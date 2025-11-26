'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Flame, ArrowLeft } from 'lucide-react'

type FloatingEmoji = {
  id: number
  emoji: string
  left: number
  top: number
  delay: number
  duration: number
}

export default function DownloadPage() {
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([])

  // Gerar emojis flutuantes aleatórios
  useEffect(() => {
    const emojis = ['🔥', '❤️', '😍', '💕', '💖', '💗', '💘', '💝']
    const newEmojis: FloatingEmoji[] = []
    
    for (let i = 0; i < 15; i++) {
      newEmojis.push({
        id: i,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4
      })
    }
    
    setFloatingEmojis(newEmojis)
  }, [])

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animações de fundo - Emojis flutuantes */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {floatingEmojis.map((emoji) => (
          <div
            key={emoji.id}
            className="absolute text-4xl animate-float-pulse opacity-0"
            style={{
              left: `${emoji.left}%`,
              top: `${emoji.top}%`,
              animationDelay: `${emoji.delay}s`,
              animationDuration: `${emoji.duration}s`,
            }}
          >
            {emoji.emoji}
          </div>
        ))}
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-[#0A0A0A]/80 backdrop-blur-sm border-b border-[#2A2A2A]">
          <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
              <Flame className="w-8 h-8 text-[#F97316]" />
              <h1 className="text-3xl font-bold text-white">MatchFire</h1>
            </Link>
            <Link 
              href="/"
              className="flex items-center gap-2 text-white hover:text-[#F97316] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </Link>
          </div>
        </div>

        {/* Conteúdo da página */}
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
          <div className="text-center space-y-8">
            {/* Título principal */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Baixe o
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FBBF24] to-[#F97316]">
                  MatchFire
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
                Encontre seu match perfeito e descubra dates incríveis baseados nas suas preferências.
              </p>
            </div>

            {/* Características do App */}
            <div className="bg-[#0A0A0A]/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-[#2A2A2A] space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                Características do App
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-[#DC2626]/20 to-[#EA580C]/20 backdrop-blur-sm rounded-2xl p-6 border border-[#2A2A2A] hover:scale-105 transition-transform">
                  <div className="text-5xl mb-4">🔥</div>
                  <h3 className="text-xl font-bold text-white mb-2">Matches Perfeitos</h3>
                  <p className="text-white/70">Algoritmo inteligente que encontra pessoas compatíveis com você</p>
                </div>

                <div className="bg-gradient-to-br from-[#EA580C]/20 to-[#F97316]/20 backdrop-blur-sm rounded-2xl p-6 border border-[#2A2A2A] hover:scale-105 transition-transform">
                  <div className="text-5xl mb-4">💕</div>
                  <h3 className="text-xl font-bold text-white mb-2">Dates Únicos</h3>
                  <p className="text-white/70">Sugestões personalizadas de encontros baseadas em interesses mútuos</p>
                </div>

                <div className="bg-gradient-to-br from-[#F97316]/20 to-[#FBBF24]/20 backdrop-blur-sm rounded-2xl p-6 border border-[#2A2A2A] hover:scale-105 transition-transform">
                  <div className="text-5xl mb-4">🎵</div>
                  <h3 className="text-xl font-bold text-white mb-2">Playlists Especiais</h3>
                  <p className="text-white/70">Música perfeita para cada momento do seu encontro</p>
                </div>
              </div>

              {/* Botão CTA */}
              <div className="pt-8">
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-orange-500 text-white font-bold text-lg px-12 py-6 rounded-2xl hover:scale-105 transition-all shadow-2xl hover:shadow-[0_0_40px_rgba(251,191,36,0.5)]"
                >
                  💕 Baixar MatchFire 💕
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Estilos CSS para animações */}
      <style jsx>{`
        @keyframes float-pulse {
          0% {
            opacity: 0;
            transform: translateY(0) scale(0.8);
          }
          10% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
            transform: translateY(-30px) scale(1.2);
          }
          90% {
            opacity: 0.6;
          }
          100% {
            opacity: 0;
            transform: translateY(-60px) scale(0.8);
          }
        }

        .animate-float-pulse {
          animation: float-pulse infinite ease-in-out;
        }
      `}</style>
    </div>
  )
}
