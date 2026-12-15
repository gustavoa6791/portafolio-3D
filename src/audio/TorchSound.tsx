import { useEffect, useState } from 'react'
import { PositionalAudio } from 'three'
import type { Vec3 } from '../types'
import { listener } from './listener'
import { getCrackle } from './sounds'

// El fuego de la antorcha suena desde donde esta: entre mas lejos, mas bajito.
export function TorchSound({ position }: { position: Vec3 }) {
  const [sound] = useState(() => new PositionalAudio(listener))

  useEffect(() => {
    sound.setBuffer(getCrackle())
    sound.setLoop(true)
    sound.setDistanceModel('exponential')
    sound.setRefDistance(2)
    sound.setRolloffFactor(1.8)
    // Cada antorcha arranca en un punto distinto pa que no suenen en coro.
    sound.play(Math.random())
    return () => {
      if (sound.isPlaying) sound.stop()
    }
  }, [sound])

  return <primitive object={sound} position={position} />
}
