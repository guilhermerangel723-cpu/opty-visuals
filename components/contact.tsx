"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, Instagram, Send } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contato" className="py-20 bg-[#F5F5F5]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F0F0F] mb-4">Contato</h2>
            <p className="text-gray-600 text-lg">
              Sua imagem merece o melhor cuidado. Fale com a Opty Visuals e descubra o poder de uma boa edição.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome
                  </label>
                  <Input
                    id="nome"
                    type="text"
                    placeholder="Seu nome"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <Textarea
                    id="mensagem"
                    placeholder="Conte-nos sobre seu projeto..."
                    value={formData.mensagem}
                    onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                    className="rounded-lg min-h-32"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#FFD633] text-[#0F0F0F] hover:bg-[#FFD633]/90 rounded-full text-lg font-semibold"
                >
                  Enviar Mensagem
                  <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-[#0F0F0F] p-8 rounded-2xl text-white">
                <h3 className="text-2xl font-bold mb-6 text-[#FFD633]">Fale com a Opty Visuals</h3>

                <div className="space-y-4">
                  <a
                    href="https://wa.me/5511999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-[#1A1A1A] rounded-xl hover:bg-[#FFD633]/10 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-[#FFD633]/10 rounded-full flex items-center justify-center group-hover:bg-[#FFD633]/20">
                      <MessageCircle className="w-6 h-6 text-[#FFD633]" />
                    </div>
                    <div>
                      <div className="font-semibold">WhatsApp</div>
                      <div className="text-sm text-gray-400">Resposta rápida</div>
                    </div>
                  </a>

                  <a
                    href="https://instagram.com/optyvisuals"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-[#1A1A1A] rounded-xl hover:bg-[#FFD633]/10 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-[#FFD633]/10 rounded-full flex items-center justify-center group-hover:bg-[#FFD633]/20">
                      <Instagram className="w-6 h-6 text-[#FFD633]" />
                    </div>
                    <div>
                      <div className="font-semibold">Instagram</div>
                      <div className="text-sm text-gray-400">@optyvisuals</div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-[#FFD633] p-8 rounded-2xl">
                <h4 className="text-xl font-bold text-[#0F0F0F] mb-3">Amostra Gratuita</h4>
                <p className="text-[#0F0F0F] mb-4">Envie uma foto e receba uma edição de amostra sem compromisso!</p>
                <Button className="w-full bg-[#0F0F0F] text-white hover:bg-[#0F0F0F]/90 rounded-full">
                  Solicitar Amostra
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
