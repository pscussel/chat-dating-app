'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Shield, AlertTriangle, Heart, Lock, UserCheck, ArrowLeft, Flame } from 'lucide-react'

type FloatingEmoji = {
  id: number
  emoji: string
  left: number
  top: number
  delay: number
  duration: number
}

export default function SegurancaPage() {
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
          <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
              <Flame className="w-8 h-8 text-[#F97316]" />
              <h1 className="text-3xl font-bold text-white">MatchFire</h1>
            </Link>
            
            {/* Botões Saiba mais e Segurança */}
            <div className="flex items-center gap-4 sm:gap-6">
              <Link 
                href="/como-funciona" 
                className="text-white font-bold underline hover:no-underline hover:text-[#F97316] transition-all text-sm sm:text-base"
              >
                Saiba mais
              </Link>
              <Link 
                href="/seguranca" 
                className="text-white font-bold underline hover:no-underline hover:text-[#F97316] transition-all text-sm sm:text-base"
              >
                Segurança
              </Link>
            </div>
          </div>
        </div>

        {/* Conteúdo da página */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Botão Voltar */}
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-[#F97316] hover:text-[#DC2626] transition-colors mb-8 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar para o início
          </Link>

          {/* Hero Section */}
          <div className="text-center mb-12">
            <Shield className="w-20 h-20 text-[#F97316] mx-auto mb-6 animate-pulse" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Sua Segurança é Nossa Prioridade
            </h1>
            <p className="text-[#9CA3AF] text-lg max-w-2xl mx-auto">
              No MatchFire, levamos a segurança a sério. Aqui estão algumas dicas importantes para garantir que sua experiência seja segura e positiva.
            </p>
          </div>

          {/* Seções de Segurança */}
          <div className="space-y-8">
            {/* Segurança Online */}
            <div className="bg-gradient-to-br from-[#F97316]/20 to-[#FF6B35]/20 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-[#F97316]/50">
              <div className="flex items-start gap-4 mb-4">
                <Lock className="w-8 h-8 text-[#F97316] flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold text-white mb-3">Segurança Online</h2>
                  <ul className="space-y-3 text-[#E5E7EB]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Nunca compartilhe informações pessoais sensíveis (endereço completo, dados bancários, documentos) antes de conhecer bem a pessoa</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Mantenha as conversas dentro da plataforma até se sentir confortável</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Desconfie de perfis que parecem bons demais para ser verdade</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Use senhas fortes e únicas para sua conta</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Conhecendo Alguém Pessoalmente */}
            <div className="bg-gradient-to-br from-[#F97316]/20 to-[#FF6B35]/20 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-[#F97316]/50">
              <div className="flex items-start gap-4 mb-4">
                <UserCheck className="w-8 h-8 text-[#F97316] flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold text-white mb-3">Conhecendo Alguém Pessoalmente</h2>
                  <ul className="space-y-3 text-[#E5E7EB]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Sempre marque o primeiro encontro em um local público e movimentado</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Avise um amigo ou familiar sobre onde você estará e com quem</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Leve seu próprio meio de transporte e não dependa da outra pessoa</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Mantenha seu celular carregado e com você o tempo todo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Confie nos seus instintos - se algo parecer errado, vá embora</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Saúde Sexual e Consentimento */}
            <div className="bg-gradient-to-br from-[#F97316]/20 to-[#FF6B35]/20 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-[#F97316]/50">
              <div className="flex items-start gap-4 mb-4">
                <Heart className="w-8 h-8 text-[#F97316] flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold text-white mb-3">Saúde Sexual e Consentimento</h2>
                  <ul className="space-y-3 text-[#E5E7EB]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Consentimento deve ser claro, entusiástico e contínuo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Use sempre proteção e pratique sexo seguro</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Faça exames regulares de ISTs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Respeite os limites da outra pessoa e comunique os seus</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F97316] mt-1">•</span>
                      <span>Nunca pressione ou se sinta pressionado a fazer algo desconfortável</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sinais de Alerta */}
            <div className="bg-gradient-to-br from-[#DC2626]/20 to-[#EF4444]/20 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-[#DC2626]/50">
              <div className="flex items-start gap-4 mb-4">
                <AlertTriangle className="w-8 h-8 text-[#DC2626] flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold text-white mb-3">Sinais de Alerta</h2>
                  <p className="text-[#E5E7EB] mb-4">
                    Fique atento a estes comportamentos que podem indicar problemas:
                  </p>
                  <ul className="space-y-3 text-[#E5E7EB]">
                    <li className="flex items-start gap-2">
                      <span className="text-[#DC2626] mt-1">⚠️</span>
                      <span>Pedidos de dinheiro ou ajuda financeira</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#DC2626] mt-1">⚠️</span>
                      <span>Pressão para sair da plataforma rapidamente</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#DC2626] mt-1">⚠️</span>
                      <span>Histórias inconsistentes ou contraditórias</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#DC2626] mt-1">⚠️</span>
                      <span>Recusa em fazer videochamada ou encontrar pessoalmente</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#DC2626] mt-1">⚠️</span>
                      <span>Comportamento controlador ou possessivo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#DC2626] mt-1">⚠️</span>
                      <span>Desrespeito aos seus limites ou decisões</span>
                    </li>
                  </ul>
                </div>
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
