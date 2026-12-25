import type { Vector3Tuple } from 'three'

// Units: the desk is 1 unit long. The visitor looks from the chair side (-x) with +z to the right.
export const models = {
  workstation: '/models/workstation.glb',
  djController: '/models/dj-controller.glb',
  coco: '/models/coco.glb',
  lampOff: '/models/lamp-off.glb',
  lampOn: '/models/lamp-on.glb',
}

export const camera = {
  direction: [-1, 0.85, 1] as Vector3Tuple,
  target: [0.088, 0.27, 0.118] as Vector3Tuple,
  /** World-space area that must always stay in frame. */
  frame: { width: 1.46, height: 1.0 },
}

export const placement = {
  djController: { position: [0.2, 0.3477, -0.33] as Vector3Tuple, scale: 0.185, rotationY: -Math.PI / 2 },
  coco: { position: [-0.27, 0.008, 0.165] as Vector3Tuple, scale: 0.2, rotationY: -Math.PI / 4 },
  lamp: { position: [0.3, 0, 0.64] as Vector3Tuple, scale: 0.8 },
}

/** Corners of the monitor glass, measured from the workstation model: [x, y, z]. */
export const screenCorners = {
  topLeft: [0.286, 0.597, -0.128],
  topRight: [0.2834, 0.597, 0.175],
  bottomLeft: [0.2577, 0.4205, -0.128],
  bottomRight: [0.2552, 0.4205, 0.175],
}
