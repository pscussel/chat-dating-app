'use client'

import { useState, useEffect } from 'react'
import { supabase, Profile, calculateDistance } from '@/lib/supabase'
import { Heart, X, MapPin, MessageCircle, User, LogOut } from 'lucide-react'
import MatchesView from './MatchesView'
import EditProfile from './EditProfile'

type DiscoveryScreenProps = {
  user: any
}

export default function DiscoveryScreen({ user }: DiscoveryScreenProps) {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [myProfile, setMyProfile] = useState<Profile | null>(null)
  const [showMatches, setShowMatches] = useState(false)
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [matchCount, setMatchCount] = useState(0)

  useEffect(() => {
    loadMyProfile()
    loadProfiles()
    loadMatchCount()
  }, [user])

  const loadMyProfile = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (data) {
      setMyProfile(data)
      // Solicitar localização do usuário
      if (navigator.geolocation && (!data.latitude || !data.longitude)) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          await supabase
            .from('profiles')
            .update({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            })
            .eq('user_id', user.id)
          
          setMyProfile((prev) => prev ? {
            ...prev,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          } : null)
        })
      }
    }
  }

  const loadProfiles = async () => {
    setLoading(true)
    
    // Buscar perfis que ainda não foram curtidos ou descartados
    const { data: likedProfiles } = await supabase
      .from('likes')
      .select('to_user_id')
      .eq('from_user_id', user.id)

    const likedIds = likedProfiles?.map((l) => l.to_user_id) || []

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .neq('user_id', user.id)
      .not('user_id', 'in', `(${likedIds.join(',') || 'null'})`)
      .limit(20)

    setProfiles(data || [])
    setLoading(false)
  }

  const loadMatchCount = async () => {
    const { data } = await supabase
      .from('matches')
      .select('id')
      .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)

    setMatchCount(data?.length || 0)
  }

  const handleLike = async () => {
    const currentProfile = profiles[currentIndex]
    if (!currentProfile) return

    await supabase.from('likes').insert({
      from_user_id: user.id,
      to_user_id: currentProfile.user_id,
    })

    setCurrentIndex((prev) => prev + 1)
    loadMatchCount()
  }

  const handleDislike = () => {
    setCurrentIndex((prev) => prev + 1)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  const getDistance = (profile: Profile) => {
    if (!myProfile?.latitude || !myProfile?.longitude || !profile.latitude || !profile.longitude) {
      return null
    }
    return calculateDistance(
      myProfile.latitude,
      myProfile.longitude,
      profile.latitude,
      profile.longitude
    )
  }

  if (showEditProfile) {
    return <EditProfile user={user} onBack={() => setShowEditProfile(false)} />
  }

  if (showMatches) {
    return <MatchesView user={user} onBack={() => setShowMatches(false)} />
  }

  const currentProfile = profiles[currentIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-white fill-white" />
            <h1 className="text-2xl font-bold text-white">DateApp</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowEditProfile(true)}
              className="p-2 hover:bg-white/20 rounded-full transition-all"
            >
              <User className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => setShowMatches(true)}
              className="relative p-2 hover:bg-white/20 rounded-full transition-all"
            >
              <MessageCircle className="w-6 h-6 text-white" />
              {matchCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {matchCount}
                </span>
              )}
            </button>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-white/20 rounded-full transition-all"
            >
              <LogOut className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-4 py-8">
        {loading ? (
          <div className="text-white text-center text-xl">Carregando perfis...</div>
        ) : !currentProfile ? (
          <div className="bg-white rounded-3xl p-12 text-center">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Sem mais perfis
            </h2>
            <p className="text-gray-600">
              Volte mais tarde para ver novos perfis próximos de você!
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Foto */}
            <div className="relative h-96 bg-gradient-to-br from-pink-200 to-purple-200">
              {currentProfile.photos && currentProfile.photos.length > 0 ? (
                <img
                  src={currentProfile.photos[0]}
                  alt={currentProfile.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-32 h-32 text-gray-400" />
                </div>
              )}
              
              {/* Distância */}
              {getDistance(currentProfile) !== null && (
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-full flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-white" />
                  <span className="text-white font-semibold">
                    {getDistance(currentProfile)! < 1
                      ? `${Math.round(getDistance(currentProfile)! * 1000)}m`
                      : `${getDistance(currentProfile)!.toFixed(1)}km`}
                  </span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {currentProfile.name}
              </h2>
              
              {currentProfile.job && (
                <p className="text-gray-600 mb-1">{currentProfile.job}</p>
              )}
              
              {currentProfile.education && (
                <p className="text-gray-600 mb-3">{currentProfile.education}</p>
              )}

              {currentProfile.bio && (
                <p className="text-gray-700 mb-4">{currentProfile.bio}</p>
              )}

              {currentProfile.selected_interests && currentProfile.selected_interests.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {currentProfile.selected_interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Botões de ação */}
            <div className="flex gap-4 p-6 pt-0">
              <button
                onClick={handleDislike}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all"
              >
                <X className="w-6 h-6" />
                Passar
              </button>
              <button
                onClick={handleLike}
                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-lg text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all"
              >
                <Heart className="w-6 h-6 fill-white" />
                Curtir
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
