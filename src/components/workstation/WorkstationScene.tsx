import { Html, useGLTF } from '@react-three/drei'
import { Canvas, createPortal, useFrame, useThree } from '@react-three/fiber'
import { Fragment, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import * as THREE from 'three'
import { MonitorScreen } from './MonitorScreen'
import { playClick } from '../../sounds'
import { models, placement, rugColor, views } from './sceneConfig'
import type { ViewName } from './sceneConfig'

export type WorkstationSceneProps = {
  dark: boolean
  playing: boolean
  view: ViewName
  /** Called once the camera has finished moving. */
  onArrive: (view: ViewName) => void
  /** Increments every time Coco is petted. */
  pets: number
  reducedMotion: boolean
  active: boolean
  onPet: () => void
  onOpenMix: () => void
  onToggleTheme: () => void
  onReady: () => void
}

/** Three.js objects are mutable by design, so models are configured in place once loaded. */
function enableShadows(scene: THREE.Object3D) {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    object.castShadow = true
    object.receiveShadow = true
    const material = object.material as THREE.MeshStandardMaterial
    material.metalness = Math.min(material.metalness, 0.4)
  })
}

function useModel(url: string) {
  const { scene } = useGLTF(url, false, true)
  useLayoutEffect(() => enableShadows(scene), [scene])
  return scene
}

const ZOOM_SECONDS = 1.2

type Pose = { target: THREE.Vector3; direction: THREE.Vector3; frame: { width: number; height: number } }

function poseOf(view: ViewName): Pose {
  const { target, direction, frame } = views[view]
  return {
    target: new THREE.Vector3(...target),
    direction: new THREE.Vector3(...direction).normalize(),
    frame: { ...frame },
  }
}

function blend(from: Pose, to: Pose, amount: number): Pose {
  const between = (a: number, b: number) => a * (b / a) ** amount
  return {
    target: from.target.clone().lerp(to.target, amount),
    direction: from.direction.clone().lerp(to.direction, amount).normalize(),
    frame: {
      width: between(from.frame.width, to.frame.width),
      height: between(from.frame.height, to.frame.height),
    },
  }
}

function applyPose(camera: THREE.Camera, { target, direction, frame }: Pose, width: number, height: number) {
  if (!(camera instanceof THREE.OrthographicCamera)) return
  camera.position.copy(target).addScaledVector(direction, 6)
  camera.lookAt(target)
  camera.zoom = Math.min(width / frame.width, height / frame.height)
  // Close up on short stages (phones), leave more room above for the floating controls
  if (height < 340) camera.position.y += Math.max(0, 0.4 - frame.height) * 0.4
  camera.updateProjectionMatrix()
}

type CameraRigProps = { view: ViewName; reducedMotion: boolean; onArrive: (view: ViewName) => void }

/** Moves the camera from wherever it is to the requested view. */
function CameraRig({ view, reducedMotion, onArrive }: CameraRigProps) {
  const pose = useRef(poseOf('room'))
  const move = useRef({ view: 'room' as ViewName, from: poseOf('room'), to: poseOf('room'), progress: 1 })
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const invalidate = useThree((state) => state.invalidate)

  useLayoutEffect(() => {
    applyPose(camera, pose.current, size.width, size.height)
    invalidate()
  }, [camera, size, invalidate])

  useEffect(() => {
    if (move.current.view === view) return
    move.current = { view, from: pose.current, to: poseOf(view), progress: 0 }
    invalidate()
  }, [view, invalidate])

  useFrame((_, delta) => {
    const current = move.current
    if (current.progress >= 1) return
    current.progress = reducedMotion ? 1 : Math.min(1, current.progress + Math.min(delta, 0.05) / ZOOM_SECONDS)
    pose.current = blend(current.from, current.to, THREE.MathUtils.smootherstep(current.progress, 0, 1))
    applyPose(camera, pose.current, size.width, size.height)
    if (current.progress >= 1) onArrive(current.view)
    invalidate()
  })

  return null
}

/** Cross-fades every light between Light Mode (0) and Night Mode (1). */
function Lighting({ dark, reducedMotion }: { dark: boolean; reducedMotion: boolean }) {
  const mix = useRef(dark ? 1 : 0)
  const sky = useRef<THREE.HemisphereLight>(null)
  const sun = useRef<THREE.DirectionalLight>(null)
  const bulb = useRef<THREE.PointLight>(null)
  const pool = useRef<THREE.SpotLight>(null)
  const invalidate = useThree((state) => state.invalidate)
  const [x, , z] = placement.lamp.position
  const poolTarget = useMemo(() => {
    const target = new THREE.Object3D()
    target.position.set(-0.02, 0.05, 0.14)
    return target
  }, [])

  useEffect(() => invalidate(), [dark, invalidate])

  useFrame((_, delta) => {
    const goal = dark ? 1 : 0
    const step = reducedMotion ? 1 : Math.min(delta, 0.05) / 0.5
    mix.current += THREE.MathUtils.clamp(goal - mix.current, -step, step)
    const between = (light: number, night: number) => THREE.MathUtils.lerp(light, night, mix.current)
    if (sky.current) sky.current.intensity = between(2.3, 1.05)
    if (sun.current) sun.current.intensity = between(2.4, 0.25)
    if (bulb.current) bulb.current.intensity = between(0, 0.22)
    if (pool.current) pool.current.intensity = between(0, 2.6)
    if (mix.current !== goal) invalidate()
  })

  return (
    <>
      <hemisphereLight ref={sky} args={['#ffffff', '#cdbfae']} />
      <directionalLight
        ref={sun}
        color="#fff4e6"
        position={[-0.9, 3.2, -0.6]}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.004}
        shadow-radius={4}
      >
        <orthographicCamera attach="shadow-camera" args={[-1.3, 1.3, 1.3, -1.3, 0.1, 6]} />
      </directionalLight>
      <pointLight ref={bulb} color="#ffb45e" position={[x, 0.76, z]} distance={4} />
      <spotLight
        ref={pool}
        color="#ffc27a"
        position={[x - 0.02, 0.72, z - 0.02]}
        angle={1.15}
        penumbra={0.9}
        distance={4}
        target={poolTarget}
      />
      <primitive object={poolTarget} />
    </>
  )
}

type HotspotProps = {
  label: string
  position: [number, number, number]
  size: [number, number, number]
  labelHeight: number
  onSelect: () => void
}

/** Pointer shortcut for a control that also exists as an HTML button below the scene. */
function Hotspot({ label, position, size, labelHeight, onSelect }: HotspotProps) {
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (!hovered) return
    document.body.style.cursor = 'pointer'
    return () => {
      document.body.style.cursor = ''
    }
  }, [hovered])

  return (
    <>
      <mesh
        position={position}
        visible={false}
        onClick={(event) => {
          event.stopPropagation()
          playClick()
          onSelect()
        }}
        onPointerOver={(event) => {
          if (event.pointerType === 'mouse') setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={size} />
      </mesh>
      {hovered && (
        <Html position={[position[0], labelHeight, position[2]]} center zIndexRange={[5, 0]}>
          <span className="scene-label" aria-hidden="true">
            {label}
          </span>
        </Html>
      )}
    </>
  )
}

function DJController({ playing }: { playing: boolean }) {
  const scene = useModel(models.djController)
  const { position, scale, rotationY } = placement.djController
  const wheels = useMemo(
    () =>
      ['JogWheelLeft', 'JogWheelRight'].flatMap((name) => {
        const wheel = scene.getObjectByName(name)
        if (!(wheel instanceof THREE.Mesh)) return []
        // Compressed models use their own local units, so measure rather than assume
        const bounds = new THREE.Box3().setFromBufferAttribute(wheel.geometry.attributes.position)
        return [{ wheel, radius: bounds.max.x, top: bounds.max.z }]
      }),
    [scene],
  )
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => invalidate(), [playing, invalidate])

  useFrame((_, delta) => {
    if (!playing) return
    // 33⅓ rpm
    for (const { wheel } of wheels) wheel.rotateZ(-3.49 * Math.min(delta, 0.05))
    invalidate()
  })

  return (
    <>
      <primitive object={scene} position={position} scale={scale} rotation-y={rotationY} />
      {wheels.map(({ wheel, radius, top }) => (
        <Fragment key={wheel.name}>
          {createPortal(
            // Position marker, so the black records visibly turn
            <mesh position={[radius * 0.68, 0, top + radius * 0.02]}>
              <planeGeometry args={[radius * 0.5, radius * 0.11]} />
              <meshBasicMaterial color="#f3e6cf" />
            </mesh>,
            wheel,
          )}
        </Fragment>
      ))}
    </>
  )
}

const PET_SECONDS = 0.9

function Coco({ pets, reducedMotion }: { pets: number; reducedMotion: boolean }) {
  const scene = useModel(models.coco)
  const group = useRef<THREE.Group>(null)
  const elapsed = useRef(PET_SECONDS)
  const invalidate = useThree((state) => state.invalidate)
  const { position, scale, rotationY } = placement.coco

  useEffect(() => {
    if (pets === 0) return
    if (!reducedMotion) elapsed.current = 0
    invalidate()
  }, [pets, reducedMotion, invalidate])

  useFrame((_, delta) => {
    if (!group.current || elapsed.current >= PET_SECONDS) return
    elapsed.current = Math.min(elapsed.current + Math.min(delta, 0.05), PET_SECONDS)
    const t = elapsed.current / PET_SECONDS
    group.current.position.y = position[1] + Math.abs(Math.sin(t * Math.PI * 2)) * 0.022 * (1 - t)
    group.current.rotation.z = Math.sin(t * Math.PI * 2) * 0.09 * (1 - t)
    invalidate()
  })

  return (
    <>
      <group ref={group} position={position} rotation-y={rotationY}>
        <primitive object={scene} scale={scale} />
      </group>
      {/* Beside his head in the close-up */}
      {pets > 0 && (
        <Html key={pets} position={[position[0] + 0.05, 0.18, position[2] + 0.044]} center zIndexRange={[5, 0]}>
          <svg className="coco-heart" viewBox="0 0 24 24" width="38" height="38" aria-hidden="true">
            <path d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.6A5 5 0 0 1 22 8c0 4-3 7.5-10 13Z" />
          </svg>
        </Html>
      )}
    </>
  )
}

function LampOff({ visible }: { visible: boolean }) {
  const scene = useModel(models.lampOff)

  useLayoutEffect(() => {
    // Its long shadow would run past the edge of the canvas
    scene.traverse((object) => (object.castShadow = false))
  }, [scene])

  return (
    <primitive object={scene} visible={visible} position={placement.lamp.position} scale={placement.lamp.scale} rotation-y={1.1} />
  )
}

function LampOn({ visible, onLoaded }: { visible: boolean; onLoaded: () => void }) {
  const scene = useModel(models.lampOn)

  useLayoutEffect(() => {
    scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return
      object.castShadow = false // the light sits inside the shade
      const material = object.material as THREE.MeshStandardMaterial
      material.emissive.set('#ffc98a')
      material.emissiveMap = material.map
      material.emissiveIntensity = 0.75
      material.needsUpdate = true
    })
    onLoaded()
  }, [scene, onLoaded])

  return (
    <primitive object={scene} visible={visible} position={placement.lamp.position} scale={placement.lamp.scale} rotation-y={1.35} />
  )
}

function Lamp({ dark }: { dark: boolean }) {
  const [litModelReady, setLitModelReady] = useState(false)
  const markReady = useMemo(() => () => setLitModelReady(true), [])
  const lit = dark && litModelReady

  return (
    <>
      <LampOff visible={!lit} />
      <Suspense fallback={null}>
        <LampOn visible={lit} onLoaded={markReady} />
      </Suspense>
    </>
  )
}

/**
 * The desk model is a single mesh with one texture, so the rug is picked out in the shader:
 * the strongly red surface at floor level. Its pile keeps the light and dark of the texture.
 */
function tintRug(scene: THREE.Object3D) {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    const material = object.material as THREE.MeshStandardMaterial
    material.onBeforeCompile = (shader) => {
      shader.uniforms.rugColor = { value: new THREE.Color(rugColor) }
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vFloorHeight;')
        .replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nvFloorHeight = (modelMatrix * vec4(transformed, 1.0)).y;',
        )
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec3 rugColor;\nvarying float vFloorHeight;')
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
          float redness = 1.0 - smoothstep(0.08, 0.2, diffuseColor.g / max(diffuseColor.r, 0.001));
          float isRug = redness * smoothstep(0.05, 0.15, diffuseColor.r) * step(vFloorHeight, 0.025);
          // Average red of the original texture (0.76), adjusted per channel for the scene's
          // lighting so that the sunlit rug appears on screen as rugColor
          diffuseColor.rgb = mix(diffuseColor.rgb, rugColor * diffuseColor.r / vec3(0.99, 0.91, 0.8), isRug);`,
        )
    }
    material.needsUpdate = true
  })
}

function Desk({ children, onReady }: { children: ReactNode; onReady: () => void }) {
  const scene = useModel(models.workstation)
  useLayoutEffect(() => tintRug(scene), [scene])
  useEffect(onReady, [onReady])
  return (
    <>
      <primitive object={scene} />
      {children}
    </>
  )
}

const [cocoX, , cocoZ] = placement.coco.position

export default function WorkstationScene(props: WorkstationSceneProps) {
  const { dark, playing, view, onArrive, pets, reducedMotion, active, onPet, onOpenMix, onToggleTheme, onReady } = props

  return (
    <Canvas
      orthographic
      camera={{ near: 0.1, far: 20 }}
      dpr={[1, 2]}
      shadows="percentage"
      frameloop={active ? 'demand' : 'never'}
      gl={{ alpha: true, antialias: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 0.95 }}
      aria-hidden="true"
    >
      <CameraRig view={view} reducedMotion={reducedMotion} onArrive={onArrive} />
      <Lighting dark={dark} reducedMotion={reducedMotion} />
      <mesh rotation-x={-Math.PI / 2} position-y={-0.001} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <shadowMaterial opacity={dark ? 0.35 : 0.2} />
      </mesh>
      <Suspense fallback={null}>
        <Desk onReady={onReady}>
          <MonitorScreen />
          <DJController playing={playing} />
          <Coco pets={pets} reducedMotion={reducedMotion} />
          <Lamp dark={dark} />
        </Desk>
      </Suspense>
      {view === 'room' && (
        <>
          <Hotspot label="Pet Coco" position={[cocoX, 0.1, cocoZ]} size={[0.18, 0.2, 0.18]} labelHeight={0.27} onSelect={onPet} />
          <Hotspot label="Play my latest mix" position={[0.2, 0.36, -0.33]} size={[0.18, 0.05, 0.32]} labelHeight={0.46} onSelect={onOpenMix} />
          <Hotspot label={dark ? 'Lights on' : 'Lights off'} position={[0.3, 0.4, 0.64]} size={[0.22, 0.8, 0.22]} labelHeight={0.88} onSelect={onToggleTheme} />
        </>
      )}
    </Canvas>
  )
}

for (const url of Object.values(models)) useGLTF.preload(url, false, true)
