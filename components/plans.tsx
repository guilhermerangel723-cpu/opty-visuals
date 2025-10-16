import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function Plans() {
  const plans = [
    {
      name: "Start",
      price: "R$59,99",
      description: "Correção de luz, cor e contraste — edição básica e eficaz.",
      features: ["Correção de luz e cor", "Ajuste de contraste", "Entrega em 48h", "Até 10 fotos/mês"],
      highlight: false,
    },
    {
      name: "Pro",
      price: "R$99,99",
      description: "Edição avançada com textura, nitidez e realce profissional.",
      features: [
        "Tudo do plano Start",
        "Textura e nitidez",
        "Realce profissional",
        "Entrega em 24h",
        "Até 30 fotos/mês",
        "Suporte prioritário",
      ],
      highlight: true,
    },
    {
      name: "Plus",
      price: "R$199,99",
      description: "Edição premium com retoques completos e ambientação realista.",
      features: [
        "Tudo do plano Pro",
        "Retoques completos",
        "Ambientação realista",
        "Remoção de objetos",
        "Entrega em 12h",
        "Fotos ilimitadas",
        "Gerente dedicado",
      ],
      highlight: false,
    },
  ]

  return (
    <section id="planos" className="py-20 bg-[#F5F5F5]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F0F0F] mb-4">Planos e Preços</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Escolha o plano ideal para suas necessidades</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 ${
                plan.highlight ? "ring-4 ring-[#FFD633] relative" : ""
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FFD633] text-[#0F0F0F] px-4 py-1 rounded-full text-sm font-bold">
                  Mais Popular
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-[#0F0F0F] mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-[#FFD633] mb-2">{plan.price}</div>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-[#FFD633] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full rounded-full ${
                  plan.highlight
                    ? "bg-[#FFD633] text-[#0F0F0F] hover:bg-[#FFD633]/90"
                    : "bg-[#0F0F0F] text-white hover:bg-[#0F0F0F]/90"
                }`}
              >
                Escolher plano
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-[#0F0F0F] text-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white rounded-full px-8 bg-transparent"
          >
            Fazer orçamento personalizado
          </Button>
        </div>
      </div>
    </section>
  )
}
