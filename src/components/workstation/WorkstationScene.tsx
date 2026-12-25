import { Html, useGLTF } from '@react-three/drei'
import { Canvas, createPortal, useFrame, useThree } from '@react-three/fiber'
import { Fragment, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import * as THREE from 'three'
import { MonitorScreen } from './MonitorScreen'
import { models, placement, views } from './sceneConfig'

export type WorkstationSceneProps = {
  dark: boolean
  playing: boolean
  /** Zooms in on the DJ controller. */
  atDecks: boolean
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

const directions = {
  room: new THREE.Vector3(...views.room.direction).normalize(),
  decks: new THREE.Vector3(...views.decks.direction).normalize(),
}

/** Frames the scene: `progress` runs from the whole room (0) to the decks (1). */
function frameView(camera: THREE.Camera, width: number, height: number, progress: number) {
  if (!(camera instanceof THREE.OrthographicCamera)) return
  const { room, decks } = views
  const eased = THREE.MathUtils.smootherstep(progress, 0, 1)
  const target = new THREE.Vector3(...room.target).lerp(new THREE.Vector3(...decks.target), eased)
  // Short stages (phones) need more room above the decks for the floating player
  if (height < 340) target.y += 0.035 * eased
  const direction = directions.room.clone().lerp(directions.decks, eased).normalize()
  const zoomFor = ({ frame }: { frame: { width: number; height: number } }) =>
    Math.min(width / frame.width, height / frame.height)
  camera.position.copy(target).addScaledVector(direction, 6)
  camera.lookAt(target)
  camera.zoom = zoomFor(room) * (zoomFor(decks) / zoomFor(room)) ** eased
  camera.updateProjectionMatrix()
}

function CameraRig({ atDecks, reducedMotion }: { atDecks: boolean; reducedMotion: boolean }) {
  const progress = useRef(0)
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const invalidate = useThree((state) => state.invalidate)
  const goal = atDecks ? 1 : 0

  useLayoutEffect(() => {
    frameView(camera, size.width, size.height, progress.current)
    invalidate()
  }, [camera, size, invalidate])

  useEffect(() => invalidate(), [goal, invalidate])

  useFrame((_, delta) => {
    if (progress.current === goal) return
    const step = reducedMotion ? 1 : Math.min(delta, 0.05) / ZOOM_SECONDS
    progress.current += THREE.MathUtils.clamp(goal - progress.current, -step, step)
    frameView(camera, size.width, size.height, progress.current)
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
      {pets > 0 && (
        <Html key={pets} position={[position[0], 0.25, position[2]]} center zIndexRange={[5, 0]}>
          <svg className="coco-heart" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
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

function Desk({ children, onReady }: { children: ReactNode; onReady: () => void }) {
  const scene = useModel(models.workstation)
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
  const { dark, playing, atDecks, pets, reducedMotion, active, onPet, onOpenMix, onToggleTheme, onReady } = props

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
      <CameraRig atDecks={atDecks} reducedMotion={reducedMotion} />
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
      {!atDecks && (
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
