import { useMemo } from 'react'
import * as Astronomy from 'astronomy-engine'
import type { GeoPosition } from './useGeolocation'

const BRIGHT_STARS = [
  // 明るい星のリスト（HIP番号 or 固定名）
  { name: 'Sirius', body: 'Sirius' as Astronomy.Body },
  { name: 'Canopus', body: 'Canopus' as Astronomy.Body },
  { name: 'Arcturus', body: 'Arcturus' as Astronomy.Body },
  { name: 'Vega', body: 'Vega' as Astronomy.Body },
  { name: 'Capella', body: 'Capella' as Astronomy.Body },
  { name: 'Rigel', body: 'Rigel' as Astronomy.Body },
  { name: 'Procyon', body: 'Procyon' as Astronomy.Body },
  { name: 'Betelgeuse',body: 'Betelgeuse' as Astronomy.Body },
  { name: 'Altair', body: 'Altair' as Astronomy.Body },
  { name: 'Aldebaran', body: 'Aldebaran' as Astronomy.Body },
  // 惑星
  { name: 'Jupiter', body: 'Jupiter' as Astronomy.Body },
  { name: 'Saturn', body: 'Saturn' as Astronomy.Body },
  { name: 'Mars', body: 'Mars' as Astronomy.Body },
  { name: 'Venus', body: 'Venus' as Astronomy.Body },
]

export type StarPoint = {
name: string
altitude: number // 仰角（度）: 0=地平線, 90=天頂
azimuth: number // 方位角（度）: 0=北, 90=東
mag: number // 等級（明るさ）
}
export function useStarData(pos: GeoPosition | null, date: Date): StarPoint[] {
  return useMemo(() => {
    if (!pos) return []
    const observer = new Astronomy.Observer(pos.lat, pos.lng, 0)
    return BRIGHT_STARS.flatMap((star) => {
    try {
      const eq = Astronomy.Equator(star.body, date, observer, true, true)
      const hor = Astronomy.Horizon(date, observer, eq.ra, eq.dec, 'normal')

      if (hor.altitude < 0) return [] // 地平線以下は非表示

      return [{
        name: star.name,
        altitude: hor.altitude,
        azimuth: hor.azimuth,
        mag: 1, // astronomy-engineは等級非対応のため固定
      }]

    } catch {
      return []

    }
    })
  }, [pos, date])
}