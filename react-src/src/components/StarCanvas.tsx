import { useEffect, useRef } from 'react'
import type { StarPoint } from '../hooks/useStarData'

type Props = {
  stars: StarPoint[]
  width: number
  height: number
}

// 球面座標(方位角・仰角) → Canvas座標(x, y)
// 正射影: 天頂中心、地平線が円の外縁
function toCanvas(az: number, alt: number, cx: number, cy: number, r: number) {
  const rad_az = (az * Math.PI) / 180
  const rad_alt = (alt * Math.PI) / 180
  const dist = r * Math.cos(rad_alt) // 天頂からの距離
  const x = cx + dist * Math.sin(rad_az)
  const y = cy - dist * Math.cos(rad_az)
  return { x, y }
}

export function StarCanvas({ stars, width, height }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')!
    const cx = width / 2
    const cy = height / 2
    const r = Math.min(cx, cy) * 0.9

    // 背景（夜空）
    ctx.fillStyle = '#0a0a1a'
    ctx.fillRect(0, 0, width, height)

    // 地平線の円
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.strokeStyle = '#334'
    ctx.lineWidth = 1
    ctx.stroke()
    
    // 方位ラベル
    const dirs = [
      { label: 'N', az: 0 },
      { label: 'E', az: 90 },
      { label: 'S', az: 180 },
      { label: 'W', az: 270 },
    ]
    ctx.fillStyle = '#556'
    ctx.font = '12px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    dirs.forEach(({ label, az }) => {
      const p = toCanvas(az, 0, cx, cy, r)
      ctx.fillText(label, p.x, p.y)
    })

    // 星を描画
    stars.forEach((star) => {
      const { x, y } = toCanvas(star.azimuth, star.altitude, cx, cy, r)
      const size = Math.max(1, 4 - star.mag) // 等級が低いほど大きい

      // 光るエフェクト（グラデーション）
      const grd = ctx.createRadialGradient(x, y, 0, x, y, size * 3)
      grd.addColorStop(0, 'rgba(255,255,220,1)')
      grd.addColorStop(1, 'rgba(255,255,220,0)')
      ctx.beginPath()
      ctx.arc(x, y, size * 3, 0, Math.PI * 2)
      ctx.fillStyle = grd
      ctx.fill()

      // 星本体
      ctx.beginPath()
      ctx.arc(x, y, size, 0, Math.PI * 2)
      ctx.fillStyle = '#fff'
      ctx.fill()

      // 星名ラベル
      ctx.fillStyle = 'rgba(200,200,255,0.7)'
      ctx.font = '9px sans-serif'
      ctx.textAlign = 'left'
      ctx.fillText(star.name, x + size + 2, y)

    });

  }, [stars, width, height])

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ display: 'block' }}
    />
  )
}
