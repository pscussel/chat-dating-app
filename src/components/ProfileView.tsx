'use client'

import { type Profile } from '@/lib/supabase'
import { ArrowLeft, Heart, X, MapPin, Briefcase, GraduationCap } from 'lucide-react'

type ProfileViewProps = {
  profile: Profile
  onBack: () => void
  onLike: () => void
  onDislike: () => void
}

export default function ProfileView({ profile, onBack, onLike, onDislike }: ProfileViewProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <span className="text-white font-bold text-xl ml-4">Perfil</span>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 pb-24">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Fotos */}
          <div className="grid grid-cols-2 gap-2 p-2">
            {profile.photos && profile.photos.length > 0 ? (
              profile.photos.map((photo, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden">
                  <img
                    src={photo}
                    alt={`${profile.name} - foto ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))
            ) : (
              <div className="col-span-2 aspect-square bg-gradient-to-br from-pink-200 to-purple-200 rounded-xl flex items-center justify-center">
                <span className="text-gray-400 text-lg">Sem fotos</span>
              </div>
            )}
          </div>

          {/* Informações */}
          <div className="p-6">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">{profile.name}</h1>

            {profile.distance !== undefined && (
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <MapPin className="w-5 h-5" />
                <span>
                  {profile.distance < 1
                    ? `${Math.round(profile.distance * 1000)} metros de distância`
                    : `${profile.distance.toFixed(1)} km de distância`}
                </span>
              </div>
            )}

            {profile.job && (
              <div className="flex items-center gap-2 text-gray-700 mb-2">
                <Briefcase className="w-5 h-5" />
                <span>{profile.job}</span>
              </div>
            )}

            {profile.education && (
              <div className="flex items-center gap-2 text-gray-700 mb-4">
                <GraduationCap className="w-5 h-5" />
                <span>{profile.education}</span>
              </div>
            )}

            {profile.bio && (
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Sobre mim</h3>
                <p className="text-gray-700">{profile.bio}</p>
              </div>
            )}

            {profile.selected_interests && profile.selected_interests.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3">Interesses</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.selected_interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Botões Fixos */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/20 p-4">
        <div className="max-w-md mx-auto flex items-center justify-center gap-6">
          <button
            onClick={onDislike}
            className="bg-white border-2 border-red-500 text-red-500 rounded-full p-4 hover:bg-red-50 transition-all shadow-lg"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={onLike}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full p-4 hover:shadow-2xl transition-all shadow-lg"
          >
            <Heart className="w-8 h-8 fill-white" />
          </button>
        </div>
      </div>
    </div>
  )
}
