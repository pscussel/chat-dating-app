'use client'

import { useState, useEffect, useRef } from 'react'
import { supabase, Message } from '@/lib/supabase'
import { ArrowLeft, Send } from 'lucide-react'

type ChatViewProps = {
  user: any
  match: {
    id: string
    profile: any
  }
  onBack: () => void
}

export default function ChatView({ user, match, onBack }: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadMessages()
    
    // Subscrever a novas mensagens em tempo real
    const channel = supabase
      .channel(`messages:${match.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `match_id=eq.${match.id}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message])
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [match.id])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const loadMessages = async () => {
    setLoading(true)

    const { data } = await supabase
      .from('messages')
      .select('*')
      .eq('match_id', match.id)
      .order('created_at', { ascending: true })

    setMessages(data || [])
    setLoading(false)
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    const { error } = await supabase.from('messages').insert({
      match_id: match.id,
      sender_id: user.id,
      receiver_id: match.profile.user_id,
      text: newMessage.trim(),
    })

    if (!error) {
      setNewMessage('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 flex flex-col">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-white/20 rounded-full transition-all"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <div className="w-10 h-10 rounded-full bg-white/20 flex-shrink-0 overflow-hidden">
            {match.profile.photos && match.profile.photos.length > 0 ? (
              <img
                src={match.profile.photos[0]}
                alt={match.profile.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white font-bold">
                {match.profile.name[0]}
              </div>
            )}
          </div>
          <h1 className="text-xl font-bold text-white">{match.profile.name}</h1>
        </div>
      </div>

      {/* Mensagens */}
      <div className="flex-1 overflow-y-auto max-w-md mx-auto w-full px-4 py-6">
        {loading ? (
          <div className="text-white text-center">Carregando mensagens...</div>
        ) : messages.length === 0 ? (
          <div className="text-center text-white/80 mt-12">
            <p className="text-lg mb-2">Vocês deram match! 💕</p>
            <p>Comece a conversa enviando uma mensagem</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => {
              const isMyMessage = message.sender_id === user.id
              return (
                <div
                  key={message.id}
                  className={`flex ${isMyMessage ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                      isMyMessage
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                        : 'bg-white text-gray-900'
                    }`}
                  >
                    <p className="break-words">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        isMyMessage ? 'text-white/70' : 'text-gray-500'
                      }`}
                    >
                      {new Date(message.created_at).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              )
            })}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input de mensagem */}
      <div className="bg-white/10 backdrop-blur-sm border-t border-white/20">
        <form
          onSubmit={handleSendMessage}
          className="max-w-md mx-auto px-4 py-4 flex gap-3"
        >
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Digite uma mensagem..."
            className="flex-1 px-4 py-3 rounded-full bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center hover:shadow-lg transition-all disabled:opacity-50"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </form>
      </div>
    </div>
  )
}
