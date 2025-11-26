'use client'

import { useState, useEffect } from 'react'
import { supabase, Profile } from '@/lib/supabase'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import ChatView from './ChatView'

type MatchesViewProps = {
  user: any
  onBack: () => void
}

type MatchWithProfile = {
  id: string
  profile: Profile
  created_at: string
}

export default function MatchesView({ user, onBack }: MatchesViewProps) {
  const [matches, setMatches] = useState<MatchWithProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMatch, setSelectedMatch] = useState<MatchWithProfile | null>(null)

  useEffect(() => {
    loadMatches()
  }, [user])

  const loadMatches = async () => {
    setLoading(true)

    // Buscar matches do usuário
    const { data: matchesData } = await supabase
      .from('matches')
      .select('*')
      .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
      .order('created_at', { ascending: false })

    if (matchesData) {
      // Para cada match, buscar o perfil do outro usuário
      const matchesWithProfiles = await Promise.all(
        matchesData.map(async (match) => {
          const otherUserId = match.user1_id === user.id ? match.user2_id : match.user1_id
          
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('user_id', otherUserId)
            .single()

          return {
            id: match.id,
            profile: profile!,
            created_at: match.created_at,
          }
        })
      )

      setMatches(matchesWithProfiles.filter((m) => m.profile))
    }

    setLoading(false)
  }

  if (selectedMatch) {
    return (
      <ChatView
        user={user}
        match={selectedMatch}
        onBack={() => setSelectedMatch(null)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/20 rounded-full transition-all"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Matches</h1>
        </div>
      </div>

      {/* Lista de matches */}
      <div className="max-w-md mx-auto px-4 py-6">
        {loading ? (
          <div className="text-white text-center">Carregando matches...</div>
        ) : matches.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center">
            <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Nenhum match ainda
            </h2>
            <p className="text-gray-600">
              Continue curtindo perfis para fazer matches!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {matches.map((match) => (
              <button
                key={match.id}
                onClick={() => setSelectedMatch(match)}
                className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-200 to-purple-200 flex-shrink-0 overflow-hidden">
                  {match.profile.photos && match.profile.photos.length > 0 ? (
                    <img
                      src={match.profile.photos[0]}
                      alt={match.profile.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      {match.profile.name[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold text-gray-900 text-lg">
                    {match.profile.name}
                  </h3>
                  {match.profile.bio && (
                    <p className="text-gray-600 text-sm line-clamp-1">
                      {match.profile.bio}
                    </p>
                  )}
                </div>
                <MessageCircle className="w-6 h-6 text-pink-500" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
