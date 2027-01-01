// How far the snow leans: -1 (left) to 1 (right).
// Phones and tablets use the device tilt, computers the horizontal mouse position.

const FULL_TILT_DEGREES = 40

const clamp = (value: number) => Math.max(-1, Math.min(1, value))

export function watchTilt(onTilt: (tilt: number) => void) {
  const onOrientation = ({ beta, gamma }: DeviceOrientationEvent) => {
    if (beta === null || gamma === null) return
    // beta/gamma follow the device, so pick the axis that is horizontal on screen
    const angle = window.screen.orientation?.angle ?? 0
    const degrees = angle === 90 ? beta : angle === 270 ? -beta : angle === 180 ? -gamma : gamma
    onTilt(clamp(degrees / FULL_TILT_DEGREES))
  }
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') onTilt(clamp((event.clientX / window.innerWidth) * 2 - 1))
  }

  window.addEventListener('deviceorientation', onOrientation)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  return () => {
    window.removeEventListener('deviceorientation', onOrientation)
    window.removeEventListener('pointermove', onPointerMove)
  }
}

let asked = false

// iOS only sends orientation events after a permission prompt, which needs a tap
export function requestTiltAccess() {
  if (asked || typeof DeviceOrientationEvent === 'undefined') return
  const { requestPermission } = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }
  if (!requestPermission) return
  asked = true
  requestPermission.call(DeviceOrientationEvent).catch(() => {
    // Declined or unavailable: the snow simply falls straight
  })
}
