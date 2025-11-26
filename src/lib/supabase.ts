import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos do banco de dados
export type Profile = {
  id: string
  user_id: string
  name: string
  email: string
  birthdate: string
  gender: string
  show_gender: boolean
  interest: string
  orientation: string
  show_orientation: boolean
  intention: string
  photos: string[]
  selected_interests: string[]
  bio: string
  job: string
  education: string
  latitude: number | null
  longitude: number | null
  created_at: string
  updated_at: string
}

export type Match = {
  id: string
  user1_id: string
  user2_id: string
  created_at: string
}

export type Like = {
  id: string
  from_user_id: string
  to_user_id: string
  created_at: string
}

export type Message = {
  id: string
  match_id: string
  sender_id: string
  receiver_id: string
  text: string
  created_at: string
}

// Função para calcular distância entre dois pontos (em km)
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Raio da Terra em km
  const dLat = (lat2 - lat1) * (Math.PI / 180)
  const dLon = (lon2 - lon1) * (Math.PI / 180)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}
