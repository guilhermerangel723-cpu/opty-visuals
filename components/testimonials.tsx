import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Maria Silva",
      role: "Loja de Roupas Online",
      content:
        "A Opty Visuals transformou completamente minhas fotos de produtos. As vendas aumentaram 40% após começar a usar as imagens editadas!",
      rating: 5,
    },
    {
      name: "João Santos",
      role: "Corretor de Imóveis",
      content:
        "Profissionalismo e qualidade impecável. As fotos dos imóveis ficam incríveis e atraem muito mais interessados.",
      rating: 5,
    },
    {
      name: "Ana Costa",
      role: "Fotógrafa",
      content:
        "Parceria perfeita! A edição é sempre natural e realça exatamente o que precisa. Recomendo de olhos fechados.",
      rating: 5,
    },
  ]

  return (
    <section className="py-20 bg-[#0F0F0F]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">O que nossos clientes dizem</h2>
          <p className="text-gray-400 text-lg">Confiança construída através de resultados</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#1A1A1A] p-8 rounded-2xl border border-[#FFD633]/20 hover:border-[#FFD633]/50 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#FFD633] text-[#FFD633]" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">"{testimonial.content}"</p>
              <div className="border-t border-[#FFD633]/20 pt-4">
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-[#FFD633] text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
