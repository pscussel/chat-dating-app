'use client'

import Link from 'next/link'
import { Heart, Sparkles, MapPin, Utensils, Music, Flame, ArrowLeft, Users, Zap, Star } from 'lucide-react'
import { useEffect, useState } from 'react'

type FloatingEmoji = {
  id: number
  emoji: string
  left: number
  top: number
  delay: number
  duration: number
}

export default function AboutPage() {
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([])

  // Gerar emojis flutuantes aleatórios
  useEffect(() => {
    const emojis = ['🔥', '❤️', '😍', '💕', '💖', '💗', '💘', '💝']
    const newEmojis: FloatingEmoji[] = []
    
    for (let i = 0; i < 12; i++) {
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
            className="absolute text-3xl animate-float-pulse opacity-0"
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

      {/* Conteúdo */}
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-black/90 backdrop-blur-sm border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
              <Flame className="w-6 h-6 sm:w-8 sm:h-8 text-[#F97316]" />
              <h1 className="text-2xl sm:text-3xl font-bold text-white">MatchFire</h1>
            </Link>
            <Link 
              href="/"
              className="flex items-center gap-2 bg-white text-black font-bold px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:bg-gray-100 transition-all text-sm sm:text-base"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              Voltar
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
          <div className="mb-8 sm:mb-12">
            <Flame className="w-16 h-16 sm:w-24 sm:h-24 text-[#F97316] mx-auto mb-4 sm:mb-6 animate-pulse" />
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6">
              Dê um Match. Converse.<br />Encontre. MatchFire®
            </h2>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Vá além do seu círculo social e conecte-se com pessoas que compartilham seus interesses. 
              O MatchFire transforma preferências em momentos inesquecíveis! 🔥
            </p>
            <Link
              href="/download"
              className="inline-block bg-white text-black font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-gray-100 transition-all text-base sm:text-lg"
            >
              Participar agora
            </Link>
          </div>
        </div>

        {/* Seção: Por que escolher o MatchFire? */}
        <div className="bg-gradient-to-b from-black to-gray-900 py-12 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-16">
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                Então, por que escolher um app de<br className="hidden sm:block" />relacionamento como o MatchFire?
              </h3>
              <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto px-4">
                Quando se trata de planejar o date perfeito, você tem algumas opções: Deixar tudo para a última hora, 
                escolher sempre o mesmo lugar, ou usar o MatchFire para criar experiências únicas e personalizadas.
              </p>
            </div>

            {/* Grid de Features */}
            <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
              {/* Feature 1 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-800 hover:border-[#F97316] transition-all">
                <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Explore seus interesses</h4>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Encontre pessoas que compartilham seus gostos musicais, preferências culinárias e lugares favoritos. 
                  O MatchFire cruza as preferências de vocês para criar o date ideal.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-800 hover:border-[#F97316] transition-all">
                <Zap className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Possibilidades Infinitas</h4>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Com o MatchFire, você tem a liberdade de explorar diferentes tipos de dates: 
                  desde um jantar romântico em casa até aventuras ao ar livre em paisagens incríveis.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-800 hover:border-[#F97316] transition-all">
                <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Experiências Personalizadas</h4>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Cada sugestão é única! Receba receitas completas, playlists no Spotify e dicas especiais 
                  baseadas nas preferências reais de vocês dois.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-800 hover:border-[#F97316] transition-all">
                <Users className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Feito para Casais</h4>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Ambos preenchem suas preferências de forma independente, e nosso algoritmo inteligente 
                  encontra o equilíbrio perfeito entre os gostos de vocês.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Seção: Como Funciona */}
        <div className="bg-black py-12 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-16">
              <Link 
                href="/como-funciona"
                className="inline-block text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 hover:text-[#F97316] transition-all duration-300 hover:scale-105 transform"
              >
                Como funciona o MatchFire?
              </Link>
              <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto px-4">
                Três passos simples para criar o date perfeito
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
              {/* Passo 1 */}
              <div className="text-center">
                <div className="bg-gradient-to-br from-[#DC2626] to-[#F97316] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <span className="text-2xl sm:text-3xl font-bold text-white">1</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Primeira Pessoa</h4>
                <p className="text-sm sm:text-base text-gray-300">
                  Preencha suas preferências: tipos de comida, lugares, período do dia, paisagens e estilos musicais.
                </p>
              </div>

              {/* Passo 2 */}
              <div className="text-center">
                <div className="bg-gradient-to-br from-[#DC2626] to-[#F97316] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <span className="text-2xl sm:text-3xl font-bold text-white">2</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Segunda Pessoa</h4>
                <p className="text-sm sm:text-base text-gray-300">
                  A segunda pessoa faz o mesmo processo, compartilhando suas preferências de forma independente.
                </p>
              </div>

              {/* Passo 3 */}
              <div className="text-center">
                <div className="bg-gradient-to-br from-[#DC2626] to-[#F97316] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <span className="text-2xl sm:text-3xl font-bold text-white">3</span>
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Mágica Acontece! ✨</h4>
                <p className="text-sm sm:text-base text-gray-300">
                  Receba um date personalizado com atividades, receitas e playlist especial no Spotify!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Seção: Recursos */}
        <div className="bg-gradient-to-b from-gray-900 to-black py-12 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-16">
              <Star className="w-12 h-12 sm:w-16 sm:h-16 text-[#F97316] mx-auto mb-4 sm:mb-6 animate-pulse" />
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                Recursos Incríveis
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Recurso 1 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 text-center hover:border-[#F97316] transition-all">
                <Utensils className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mx-auto mb-4" />
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3">Receitas Completas</h4>
                <p className="text-sm sm:text-base text-gray-300">
                  Receitas detalhadas com ingredientes e modo de preparo para dates em casa.
                </p>
              </div>

              {/* Recurso 2 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 text-center hover:border-[#F97316] transition-all">
                <Music className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mx-auto mb-4" />
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3">Playlist Personalizada</h4>
                <p className="text-sm sm:text-base text-gray-300">
                  Link direto para playlists no Spotify baseadas nos estilos musicais favoritos.
                </p>
              </div>

              {/* Recurso 3 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 text-center hover:border-[#F97316] transition-all">
                <MapPin className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mx-auto mb-4" />
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3">Atividades Personalizadas</h4>
                <p className="text-sm sm:text-base text-gray-300">
                  Sugestões de lugares e atividades que combinam com as preferências de ambos.
                </p>
              </div>

              {/* Recurso 4 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 text-center hover:border-[#F97316] transition-all">
                <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mx-auto mb-4" />
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3">Dicas Especiais</h4>
                <p className="text-sm sm:text-base text-gray-300">
                  Conselhos práticos para tornar o date ainda mais especial e memorável.
                </p>
              </div>

              {/* Recurso 5 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 text-center hover:border-[#F97316] transition-all">
                <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mx-auto mb-4" />
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3">Elimina Indecisão</h4>
                <p className="text-sm sm:text-base text-gray-300">
                  Chega de ficar horas decidindo o que fazer! Tudo planejado em minutos.
                </p>
              </div>

              {/* Recurso 6 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 text-center hover:border-[#F97316] transition-all">
                <Flame className="w-10 h-10 sm:w-12 sm:h-12 text-[#F97316] mx-auto mb-4" />
                <h4 className="text-lg sm:text-xl font-bold text-white mb-3">Sempre Divertido</h4>
                <p className="text-sm sm:text-base text-gray-300">
                  O processo de descobrir o date perfeito já é parte da diversão!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="bg-black py-12 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <Flame className="w-16 h-16 sm:w-20 sm:h-20 text-[#F97316] mx-auto mb-6 sm:mb-8 animate-pulse" />
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
              Pronto para criar o date perfeito?
            </h3>
            <p className="text-base sm:text-xl text-gray-300 mb-6 sm:mb-8 px-4">
              Junte-se a milhares de casais que já descobriram a mágica do MatchFire
            </p>
            <Link
              href="/download"
              className="inline-block bg-white text-black font-bold px-6 sm:px-10 py-3 sm:py-4 rounded-full hover:bg-gray-100 transition-all text-base sm:text-lg"
            >
              Começar agora
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-black border-t border-gray-800 py-6 sm:py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <div className="flex items-center justify-center gap-2 mb-3 sm:mb-4">
              <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-[#F97316]" />
              <span className="text-lg sm:text-xl font-bold text-white">MatchFire</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-400">
              © 2024 MatchFire. Transformando preferências em momentos inesquecíveis.
            </p>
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
            opacity: 0.4;
          }
          50% {
            opacity: 0.8;
            transform: translateY(-30px) scale(1.1);
          }
          90% {
            opacity: 0.4;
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
