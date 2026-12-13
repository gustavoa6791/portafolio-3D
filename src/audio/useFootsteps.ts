import { useEffect, useState } from 'react'
import { Audio } from 'three'
import { listener } from './listener'
import { getStep } from './sounds'

const STEP_MS = 320

// Suena un paso cada STEP_MS mientras el personaje camina.
export function useFootsteps(walking: boolean) {
  const [sound] = useState(() => new Audio(listener))

  useEffect(() => {
    if (!walking) return
    const playStep = () => {
      if (listener.context.state !== 'running') return
      if (sound.isPlaying) sound.stop()
      sound.setBuffer(getStep())
      sound.setVolume(0.25)
      // Pequeña variacion pa que no suene a metronomo.
      sound.setPlaybackRate(0.9 + Math.random() * 0.2)
      sound.play()
    }
    playStep()
    const timer = window.setInterval(playStep, STEP_MS)
    return () => window.clearInterval(timer)
  }, [walking, sound])
}
