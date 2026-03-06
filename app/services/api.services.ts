import { useQuery } from "@tanstack/react-query"

const fetchParkingData = async () => {
  const res = await fetch("http://paket2.test/api/area-parkir")

  if (!res.ok) {
    throw new Error("Failed to fetch parking data")
  }

  const json = await res.json()

  return json.data 
}

export const useParkingData = () => {
  return useQuery({
    queryKey: ["parkingData"],
    queryFn: fetchParkingData,
  })
}