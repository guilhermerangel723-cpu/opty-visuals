import { Sparkles, Zap, Shield } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Sparkles,
      title: "Qualidade",
      description: "Edição premium com atenção aos mínimos detalhes",
    },
    {
      icon: Zap,
      title: "Rapidez",
      description: "Entrega ágil sem comprometer a excelência",
    },
    {
      icon: Shield,
      title: "Confiança",
      description: "Resultados profissionais que transmitem credibilidade",
    },
  ]

  return (
    <section className="py-20 bg-[#F5F5F5]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-center"
            >
              <div className="w-16 h-16 bg-[#FFD633]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-[#FFD633]" />
              </div>
              <h3 className="text-xl font-bold text-[#0F0F0F] mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
