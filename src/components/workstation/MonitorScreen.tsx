import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { palette, screenCorners } from './sceneConfig'

const KEYWORD = '#c586c0'
const NAME = '#9cdcfe'
const STRING = '#ce9178'
const PLAIN = '#d4d4d4'
const FUNC = '#dcdcaa'

type Token = [text: string, colour: string]

const code: Token[][] = [
  [['const ', KEYWORD], ['angelina', NAME], [' = {', PLAIN]],
  [['  builds', NAME], [': ', PLAIN], ["'fun things'", STRING], [',', PLAIN]],
  [['  impact', NAME], [': ', PLAIN], ["'real'", STRING], [',', PLAIN]],
  [['}', PLAIN]],
  [],
  [['while ', KEYWORD], ['(curious) {', PLAIN]],
  [['  ship', FUNC], ['(angelina)', PLAIN]],
  [['}', PLAIN]],
]

function drawEditor() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 600
  const ctx = canvas.getContext('2d')!
  const rect = (colour: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = colour
    ctx.fillRect(x, y, w, h)
  }

  rect('#1e1e1e', 0, 0, 1024, 600)
  rect('#333333', 0, 0, 72, 600) // activity bar
  for (let i = 0; i < 4; i++) rect(i === 0 ? '#ffffff' : '#858585', 22, 34 + i * 72, 28, 28)
  rect('#252526', 72, 0, 952, 58) // tabs
  rect('#1e1e1e', 72, 0, 260, 58)
  rect('#b96d54', 72, 0, 260, 4)
  rect(palette.monitor, 0, 568, 1024, 32) // status bar

  ctx.textBaseline = 'middle'
  ctx.font = '26px Menlo, Consolas, monospace'
  ctx.fillStyle = '#ffffff'
  ctx.fillText('angelina.ts', 104, 32)

  ctx.font = '500 38px Menlo, Consolas, monospace'
  code.forEach((tokens, line) => {
    const y = 104 + line * 56
    ctx.fillStyle = '#6e7681'
    ctx.fillText(String(line + 1), 100, y)
    let x = 160
    for (const [text, colour] of tokens) {
      ctx.fillStyle = colour
      ctx.fillText(text, x, y)
      x += ctx.measureText(text).width
    }
  })

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/** A VS Code-inspired editor laid over the monitor glass. */
export function MonitorScreen() {
  const texture = useMemo(() => drawEditor(), [])
  const geometry = useMemo(() => {
    const { topLeft, topRight, bottomLeft, bottomRight } = screenCorners
    const quad = new THREE.BufferGeometry()
    const positions = [...topLeft, ...bottomLeft, ...bottomRight, ...topRight]
    quad.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    quad.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 1, 1], 2))
    quad.setIndex([0, 1, 2, 0, 2, 3])
    return quad
  }, [])

  useEffect(
    () => () => {
      texture.dispose()
      geometry.dispose()
    },
    [texture, geometry],
  )

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial map={texture} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  )
}
