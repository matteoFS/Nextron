import { useEffect, useRef, useState } from 'react'
import './Eye.css'

function Eye({ status = 'normal' }) {
  const eyeRef = useRef(null)
  const irisRef = useRef(null)

  const [position, setPosition] = useState({
    irisX: 0,
    irisY: 0,
  })

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (!eyeRef.current || !irisRef.current) return

      const eyeRect = eyeRef.current.getBoundingClientRect()
      const irisRect = irisRef.current.getBoundingClientRect()

      const isInsideEye =
        event.clientX >= eyeRect.left &&
        event.clientX <= eyeRect.right &&
        event.clientY >= eyeRect.top &&
        event.clientY <= eyeRect.bottom

      if (isInsideEye) {
        setPosition({ irisX: 0, irisY: 0 })
        return
      }

      const eyeCenterX = eyeRect.left + eyeRect.width / 2
      const eyeCenterY = eyeRect.top + eyeRect.height / 2

      const irisDx = event.clientX - eyeCenterX
      const irisDy = event.clientY - eyeCenterY
      const irisMaxDistance = (eyeRect.width - irisRect.width) / 2
      const irisDistance = Math.hypot(irisDx, irisDy)
      const irisScale = irisDistance > irisMaxDistance
        ? irisMaxDistance / irisDistance
        : 1

      const irisX = irisDx * irisScale
      const irisY = irisDy * irisScale

      setPosition({
        irisX,
        irisY,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  const centerEye = () => {
    setPosition({ irisX: 0, irisY: 0 })
  }

  const isHypervigilant = status === 'hypervigilance'

  return (
    <div
      className={`eye${isHypervigilant ? ' eye--lit' : ''}${status === 'success' ? ' eye--success' : ''}`}
      ref={eyeRef}
      onMouseEnter={centerEye}
      onMouseLeave={centerEye}
      aria-label={`Olho em modo ${isHypervigilant ? 'de hipervigilância' : 'normal'}`}
    >
      <div
        className="iris"
        ref={irisRef}
        style={{ transform: `translate(${position.irisX}px, ${position.irisY}px)` }}
      >
        <div
          className={`pupil${isHypervigilant ? ' pupil--small pupil--lit' : ''}${status === 'success' ? ' pupil--success' : ''}`}
        />
      </div>
    </div>
  )
}

export default Eye