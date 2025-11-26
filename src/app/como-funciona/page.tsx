'use client'

import Link from 'next/link'
import { Heart, Sparkles, MapPin, Utensils, Music, Flame, ArrowLeft, Users, Zap, Star, CheckCircle, Clock, MessageCircle, Gift } from 'lucide-react'
import { useEffect, useState } from 'react'

type FloatingEmoji = {
  id: number
  emoji: string
  left: number
  top: number
  delay: number
  duration: number
}

export default function ComoFuncionaPage() {
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([])

  // Gerar emojis flutuantes aleatórios
  useEffect(() => {
    const emojis = ['🔥', '❤️', '😍', '💕', '💖', '💗', '💘', '💝', '✨', '🎵', '🍽️', '🌟']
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
              href="/about"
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
              Como Funciona o MatchFire? 🔥
            </h2>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Descubra como transformamos suas preferências em experiências inesquecíveis em apenas 3 passos simples!
            </p>
          </div>
        </div>

        {/* Processo Detalhado */}
        <div className="bg-gradient-to-b from-black to-gray-900 py-12 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-16">
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                O Processo Completo
              </h3>
              <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto px-4">
                Cada etapa foi pensada para criar a experiência perfeita para você e seu par
              </p>
            </div>

            {/* Passo 1 - Detalhado */}
            <div className="mb-12 sm:mb-16">
              <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 bg-black/50 backdrop-blur-sm rounded-3xl p-6 sm:p-10 border border-gray-800">
                <div className="flex-shrink-0">
                  <div className="bg-gradient-to-br from-[#DC2626] to-[#F97316] w-20 h-20 sm:w-28 sm:h-28 rounded-full flex items-center justify-center">
                    <span className="text-3xl sm:text-5xl font-bold text-white">1</span>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="text-2xl sm:text-3xl font-bold text-white mb-4">Primeira Pessoa - Suas Preferências</h4>
                  <p className="text-base sm:text-lg text-gray-300 mb-6">
                    A primeira pessoa preenche um formulário completo com suas preferências pessoais:
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 bg-black/30 rounded-xl p-4">
                      <Utensils className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Comidas Favoritas</h5>
                        <p className="text-sm text-gray-400">Italiana, japonesa, brasileira, vegetariana, etc.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-black/30 rounded-xl p-4">
                      <MapPin className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Lugares Preferidos</h5>
                        <p className="text-sm text-gray-400">Praia, montanha, cidade, campo, parques, etc.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-black/30 rounded-xl p-4">
                      <Clock className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Período do Dia</h5>
                        <p className="text-sm text-gray-400">Manhã, tarde, noite, madrugada</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-black/30 rounded-xl p-4">
                      <Music className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Estilos Musicais</h5>
                        <p className="text-sm text-gray-400">Pop, rock, jazz, eletrônica, sertanejo, etc.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Passo 2 - Detalhado */}
            <div className="mb-12 sm:mb-16">
              <div className="flex flex-col md:flex-row-reverse items-center gap-6 sm:gap-8 bg-black/50 backdrop-blur-sm rounded-3xl p-6 sm:p-10 border border-gray-800">
                <div className="flex-shrink-0">
                  <div className="bg-gradient-to-br from-[#DC2626] to-[#F97316] w-20 h-20 sm:w-28 sm:h-28 rounded-full flex items-center justify-center">
                    <span className="text-3xl sm:text-5xl font-bold text-white">2</span>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="text-2xl sm:text-3xl font-bold text-white mb-4">Segunda Pessoa - Independência Total</h4>
                  <p className="text-base sm:text-lg text-gray-300 mb-6">
                    A segunda pessoa preenche o mesmo formulário de forma completamente independente, sem ver as respostas da primeira pessoa:
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 bg-black/30 rounded-xl p-4">
                      <CheckCircle className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Privacidade Garantida</h5>
                        <p className="text-sm text-gray-400">Ninguém vê as respostas do outro até o match final</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-black/30 rounded-xl p-4">
                      <Users className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Autenticidade</h5>
                        <p className="text-sm text-gray-400">Cada pessoa expressa suas verdadeiras preferências</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-black/30 rounded-xl p-4">
                      <Zap className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Equilíbrio Perfeito</h5>
                        <p className="text-sm text-gray-400">O algoritmo encontra o meio termo ideal entre vocês dois</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Passo 3 - Detalhado */}
            <div className="mb-12 sm:mb-16">
              <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 bg-gradient-to-br from-[#DC2626]/20 to-[#F97316]/20 backdrop-blur-sm rounded-3xl p-6 sm:p-10 border-2 border-[#F97316]">
                <div className="flex-shrink-0">
                  <div className="bg-gradient-to-br from-[#DC2626] to-[#F97316] w-20 h-20 sm:w-28 sm:h-28 rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-3xl sm:text-5xl font-bold text-white">3</span>
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="text-2xl sm:text-3xl font-bold text-white mb-4">A Mágica Acontece! ✨</h4>
                  <p className="text-base sm:text-lg text-gray-300 mb-6">
                    Nosso algoritmo inteligente cruza todas as preferências e cria uma experiência única e personalizada:
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3 bg-black/40 rounded-xl p-4">
                      <Gift className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Date Personalizado</h5>
                        <p className="text-sm text-gray-400">Sugestão completa de atividade baseada em vocês</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-black/40 rounded-xl p-4">
                      <Utensils className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Receita Completa</h5>
                        <p className="text-sm text-gray-400">Ingredientes e passo a passo detalhado</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-black/40 rounded-xl p-4">
                      <Music className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Playlist no Spotify</h5>
                        <p className="text-sm text-gray-400">Link direto para playlist perfeita</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-black/40 rounded-xl p-4">
                      <Sparkles className="w-6 h-6 text-[#F97316] flex-shrink-0 mt-1" />
                      <div>
                        <h5 className="font-bold text-white mb-1">Dicas Especiais</h5>
                        <p className="text-sm text-gray-400">Conselhos para tornar tudo ainda melhor</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Diferenciais */}
        <div className="bg-black py-12 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-16">
              <Star className="w-12 h-12 sm:w-16 sm:h-16 text-[#F97316] mx-auto mb-4 sm:mb-6 animate-pulse" />
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                Por Que o MatchFire é Diferente?
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800 hover:border-[#F97316] transition-all">
                <Zap className="w-12 h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Rápido e Fácil</h4>
                <p className="text-gray-300">
                  Em menos de 5 minutos você tem um date completo planejado. Chega de indecisão!
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800 hover:border-[#F97316] transition-all">
                <Heart className="w-12 h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Sempre Único</h4>
                <p className="text-gray-300">
                  Cada sugestão é única e personalizada. Nunca dois dates são iguais!
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800 hover:border-[#F97316] transition-all">
                <Users className="w-12 h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Feito para Dois</h4>
                <p className="text-gray-300">
                  Considera as preferências de ambos igualmente. Ninguém fica de fora!
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800 hover:border-[#F97316] transition-all">
                <Sparkles className="w-12 h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Detalhes Completos</h4>
                <p className="text-gray-300">
                  Não é só uma ideia vaga. Você recebe tudo: receita, música, dicas práticas.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800 hover:border-[#F97316] transition-all">
                <MessageCircle className="w-12 h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Elimina Conflitos</h4>
                <p className="text-gray-300">
                  Sem mais "onde vamos?" ou "o que fazemos?". O MatchFire decide por vocês!
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800 hover:border-[#F97316] transition-all">
                <Flame className="w-12 h-12 text-[#F97316] mb-4" />
                <h4 className="text-xl font-bold text-white mb-3">Mantém a Chama Acesa</h4>
                <p className="text-gray-300">
                  Dates variados e criativos mantêm o relacionamento sempre interessante!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Exemplos Práticos */}
        <div className="bg-gradient-to-b from-gray-900 to-black py-12 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10 sm:mb-16">
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                Exemplos de Dates Criados
              </h3>
              <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto px-4">
                Veja alguns exemplos reais de experiências criadas pelo MatchFire
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
              {/* Exemplo 1 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#F97316] rounded-full p-2">
                    <Utensils className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Jantar Italiano em Casa</h4>
                </div>
                <p className="text-gray-300 mb-4">
                  <strong className="text-white">Preferências:</strong> Ela adora comida italiana e música jazz. Ele prefere ambientes aconchegantes e vinho.
                </p>
                <div className="bg-black/30 rounded-xl p-4 space-y-2">
                  <p className="text-sm text-gray-300">✨ <strong className="text-white">Sugestão:</strong> Jantar romântico com risoto de funghi</p>
                  <p className="text-sm text-gray-300">🎵 <strong className="text-white">Playlist:</strong> Jazz Italiano no Spotify</p>
                  <p className="text-sm text-gray-300">🍷 <strong className="text-white">Dica:</strong> Vinho tinto Chianti para harmonizar</p>
                </div>
              </div>

              {/* Exemplo 2 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#F97316] rounded-full p-2">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Piquenique na Praia</h4>
                </div>
                <p className="text-gray-300 mb-4">
                  <strong className="text-white">Preferências:</strong> Ambos adoram praia e música pop. Ela gosta de comida leve, ele de sanduíches.
                </p>
                <div className="bg-black/30 rounded-xl p-4 space-y-2">
                  <p className="text-sm text-gray-300">✨ <strong className="text-white">Sugestão:</strong> Piquenique ao pôr do sol com sanduíches gourmet</p>
                  <p className="text-sm text-gray-300">🎵 <strong className="text-white">Playlist:</strong> Pop Verão 2024</p>
                  <p className="text-sm text-gray-300">🌅 <strong className="text-white">Dica:</strong> Chegue 1h antes do pôr do sol</p>
                </div>
              </div>

              {/* Exemplo 3 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#F97316] rounded-full p-2">
                    <Music className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Noite de Cinema em Casa</h4>
                </div>
                <p className="text-gray-300 mb-4">
                  <strong className="text-white">Preferências:</strong> Ela adora filmes românticos e pipoca. Ele prefere ação e refrigerante.
                </p>
                <div className="bg-black/30 rounded-xl p-4 space-y-2">
                  <p className="text-sm text-gray-300">✨ <strong className="text-white">Sugestão:</strong> Maratona de comédias românticas com ação</p>
                  <p className="text-sm text-gray-300">🍿 <strong className="text-white">Receita:</strong> Pipoca gourmet com 3 sabores</p>
                  <p className="text-sm text-gray-300">🎬 <strong className="text-white">Dica:</strong> Prepare um cantinho aconchegante com almofadas</p>
                </div>
              </div>

              {/* Exemplo 4 */}
              <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-800">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-[#F97316] rounded-full p-2">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Trilha na Montanha</h4>
                </div>
                <p className="text-gray-300 mb-4">
                  <strong className="text-white">Preferências:</strong> Ambos adoram natureza e aventura. Ela gosta de fotografia, ele de rock.
                </p>
                <div className="bg-black/30 rounded-xl p-4 space-y-2">
                  <p className="text-sm text-gray-300">✨ <strong className="text-white">Sugestão:</strong> Trilha com paradas para fotos e lanche</p>
                  <p className="text-sm text-gray-300">🎵 <strong className="text-white">Playlist:</strong> Rock para Aventuras</p>
                  <p className="text-sm text-gray-300">📸 <strong className="text-white">Dica:</strong> Leve câmera e chegue no nascer do sol</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Final */}
        <div className="bg-black py-12 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <Flame className="w-16 h-16 sm:w-20 sm:h-20 text-[#F97316] mx-auto mb-6 sm:mb-8 animate-pulse" />
            <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
              Pronto para Experimentar?
            </h3>
            <p className="text-base sm:text-xl text-gray-300 mb-6 sm:mb-8 px-4">
              Baixe o MatchFire agora e crie seu primeiro date personalizado em minutos!
            </p>
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2 sm:gap-3 bg-gradient-to-r from-[#DC2626] to-[#F97316] text-white font-bold text-base sm:text-lg px-6 sm:px-12 py-4 sm:py-6 rounded-2xl hover:scale-105 transition-all shadow-2xl hover:shadow-[0_0_40px_rgba(249,115,22,0.6)]"
            >
              💕 Baixar MatchFire 💕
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
