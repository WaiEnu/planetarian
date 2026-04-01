import { useState, useEffect } from 'react'
import { useGeolocation } from './hooks/useGeolocation'
import { useStarData } from './hooks/useStarData'
import { StarCanvas } from './components/StarCanvas'

export default function App() {
  const { pos, error } = useGeolocation()
  const [now, setNow] = useState(new Date())

  // 1分ごとに時刻更新（星の位置を更新）
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(id)
  }, [])

  const stars = useStarData(pos, now)
  const size = Math.min(window.innerWidth, window.innerHeight)

  if (error) return (
    <div style={styles.center}>
      <p style={styles.error}>位置情報エラー: {error}</p>
    </div>
  )

  if (!pos) return (
    <div style={styles.center}>
      <p style={styles.text}>位置情報を取得中...</p>
    </div>
  )

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <p style={styles.info}>
          {now.toLocaleString('ja-JP')} ／ {stars.length}個の星が見えています
        </p>
        <p style={styles.coords}>
          緯度 {pos.lat.toFixed(2)} / 経度 {pos.lng.toFixed(2)}
        </p>
      </div>
      <StarCanvas stars={stars} width={size} height={size} />
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: { background: '#0a0a1a', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  center: { background: '#0a0a1a', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  header: { padding: '8px', textAlign: 'center' },
  info: { color: '#aab', margin: 0, fontSize: '13px' },
  coords: { color: '#667', margin: 0, fontSize: '11px' },
  text: { color: '#aab' },
  error: { color: '#f66' },
}