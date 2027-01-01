// How far the snow leans: -1 (left) to 1 (right).
// Phones and tablets use the device tilt, computers the horizontal mouse position.

const FULL_TILT_DEGREES = 35

const toRadians = (degrees: number) => (degrees * Math.PI) / 180
const clamp = (value: number) => Math.max(-1, Math.min(1, value))

// The share of gravity that pulls towards the right edge of the screen. Gamma alone isn't
// enough: it jumps between -90 and 90 when the phone is held upright.
export function tiltFromOrientation(beta: number, gamma: number, screenAngle: number) {
  const towardsDeviceRight = Math.cos(toRadians(beta)) * Math.sin(toRadians(gamma))
  const towardsDeviceBottom = Math.sin(toRadians(beta))
  const towardsScreenRight =
    screenAngle === 90
      ? towardsDeviceBottom
      : screenAngle === 270
        ? -towardsDeviceBottom
        : screenAngle === 180
          ? -towardsDeviceRight
          : towardsDeviceRight
  return clamp(towardsScreenRight / Math.sin(toRadians(FULL_TILT_DEGREES)))
}

// iOS only sends orientation events after a permission prompt, which needs a tap
let asked = false

export function requestTiltAccess() {
  if (asked || typeof DeviceOrientationEvent === 'undefined') return
  const { requestPermission } = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }
  if (!requestPermission) return
  asked = true
  requestPermission.call(DeviceOrientationEvent).catch(() => {
    // Rejected because the touch wasn't a real tap (e.g. a scroll): try again on the next one
    asked = false
  })
}

export function watchTilt(onTilt: (tilt: number) => void) {
  const onOrientation = ({ beta, gamma }: DeviceOrientationEvent) => {
    if (beta === null || gamma === null) return
    // Older iOS versions only have window.orientation, where 270 is written as -90
    const angle = window.screen.orientation?.angle ?? window.orientation ?? 0
    onTilt(tiltFromOrientation(beta, gamma, (angle + 360) % 360))
  }
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') onTilt(clamp((event.clientX / window.innerWidth) * 2 - 1))
  }

  window.addEventListener('deviceorientation', onOrientation)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('touchend', requestTiltAccess, { passive: true })
  return () => {
    window.removeEventListener('deviceorientation', onOrientation)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('touchend', requestTiltAccess)
  }
}
