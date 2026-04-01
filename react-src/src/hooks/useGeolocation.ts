import {useState, useEffect} from "react";

export type GeoPosition = {
  lat: number;
  lng: number;
}
export function useGeolocation(){
  const [pos, setPos] = useState<GeoPosition | null>(null)
  const [error, setError] = useState<string | null>(null)

useEffect(() => {
    if (!navigator.geolocation) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setError('Geolocation非対応')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (p) => setPos({ lat: p.coords.latitude, lng: p.coords.longitude }),
      (e) => setError(e.message),
      { enableHighAccuracy: true }
    )
  }, [])

return { pos, error }
}