import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-[#0F0F0F] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, #FFD633 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-[#FFD633]/10 border border-[#FFD633]/30 rounded-full">
            <span className="text-[#FFD633] font-medium">Edição Profissional de Fotos</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight text-balance">
            Transforme suas fotos em <span className="text-[#FFD633]">imagens que vendem</span>
          </h1>

          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto text-pretty">
            Edição profissional com qualidade premium, entrega rápida e resultados que transmitem confiança e
            autenticidade.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-[#FFD633] text-[#0F0F0F] hover:bg-[#FFD633]/90 rounded-full px-8 text-lg font-semibold group"
            >
              Peça uma amostra gratuita
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#FFD633] text-[#FFD633] hover:bg-[#FFD633]/10 rounded-full px-8 text-lg bg-transparent"
            >
              Ver Portfólio
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#FFD633] rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-[#FFD633] rounded-full" />
        </div>
      </div>
    </section>
  )
}
