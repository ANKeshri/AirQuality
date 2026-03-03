import { useEffect, useRef } from 'react'

const AQI_ZONES = [
  { min: 0, max: 50, label: 'Good', color: '#00e400' },
  { min: 50, max: 100, label: 'Moderate', color: '#ffff00' },
  { min: 100, max: 150, label: 'USG', color: '#ff7e00' },
  { min: 150, max: 200, label: 'Unhealthy', color: '#ff0000' },
  { min: 200, max: 300, label: 'Very Unhealthy', color: '#8f3f97' },
  { min: 300, max: 500, label: 'Hazardous', color: '#7e0023' },
]

function AqiGauge({ value, category }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = window.devicePixelRatio || 1
    const width = 380
    const height = 240
    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = width + 'px'
    canvas.style.height = height + 'px'

    const ctx = canvas.getContext('2d')
    ctx.scale(dpr, dpr)

    const cx = width / 2
    const cy = height - 30
    const outerR = 155
    const innerR = 110

    // Start angle = PI (left), End angle = 0 (right) → semicircle
    const startAngle = Math.PI
    const endAngle = 2 * Math.PI

    // Clear
    ctx.clearRect(0, 0, width, height)

    // Draw arc zones
    const totalRange = 500
    AQI_ZONES.forEach((zone) => {
      const a1 = startAngle + ((zone.min / totalRange) * Math.PI)
      const a2 = startAngle + ((zone.max / totalRange) * Math.PI)
      ctx.beginPath()
      ctx.arc(cx, cy, outerR, a1, a2)
      ctx.arc(cx, cy, innerR, a2, a1, true)
      ctx.closePath()
      ctx.fillStyle = zone.color
      ctx.fill()
    })

    // Dark circle inside
    ctx.beginPath()
    ctx.arc(cx, cy, innerR - 2, startAngle, endAngle)
    ctx.closePath()
    ctx.fillStyle = '#1a1a2e'
    ctx.fill()

    // Tick marks & labels
    const ticks = [0, 50, 100, 150, 200, 300, 500]
    ctx.fillStyle = '#ccc'
    ctx.font = 'bold 12px Segoe UI'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    ticks.forEach((tick) => {
      const angle = startAngle + (tick / totalRange) * Math.PI
      const tickOuterR = outerR + 4
      const tickInnerR = outerR - 6
      const x1 = cx + Math.cos(angle) * tickOuterR
      const y1 = cy + Math.sin(angle) * tickOuterR
      const x2 = cx + Math.cos(angle) * tickInnerR
      const y2 = cy + Math.sin(angle) * tickInnerR

      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.strokeStyle = '#ccc'
      ctx.lineWidth = 2
      ctx.stroke()

      // Label
      const labelR = outerR + 18
      const lx = cx + Math.cos(angle) * labelR
      const ly = cy + Math.sin(angle) * labelR
      ctx.fillText(tick.toString(), lx, ly)
    })

    // Needle
    const clampedValue = Math.max(0, Math.min(500, value))
    const needleAngle = startAngle + (clampedValue / totalRange) * Math.PI
    const needleLen = innerR - 15
    const nx = cx + Math.cos(needleAngle) * needleLen
    const ny = cy + Math.sin(needleAngle) * needleLen

    // Needle shadow
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(nx, ny)
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'
    ctx.lineWidth = 5
    ctx.lineCap = 'round'
    ctx.stroke()

    // Needle line
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(nx, ny)
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    ctx.stroke()

    // Needle center dot
    ctx.beginPath()
    ctx.arc(cx, cy, 8, 0, 2 * Math.PI)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(cx, cy, 4, 0, 2 * Math.PI)
    ctx.fillStyle = '#1a1a2e'
    ctx.fill()

  }, [value])

  // Get category color
  const getCatColor = () => {
    const zone = AQI_ZONES.find(z => z.label === category || 
      (category === 'Unhealthy for Sensitive Groups' && z.label === 'USG') ||
      (value >= z.min && value < z.max))
    return zone ? zone.color : '#7e0023'
  }

  return (
    <div className="gauge-wrapper">
      <canvas ref={canvasRef} />
      <div className="gauge-center-label" style={{ color: getCatColor() }}>
        <span className="gauge-category">{category}</span>
      </div>
    </div>
  )
}

export default AqiGauge
