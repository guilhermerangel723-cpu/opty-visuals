export function About() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F0F0F] mb-6">Sobre Nós</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/professional-photo-editing-workspace.jpg" alt="Opty Visuals Workspace" className="rounded-2xl shadow-lg" />
            </div>

            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Na <span className="font-bold text-[#FFD633]">Opty Visuals</span>, acreditamos que cada detalhe importa.
                Nosso trabalho é elevar suas imagens com qualidade, sutileza e um olhar artístico que transmite valor e
                autenticidade.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                Utilizamos aplicativos premium e técnicas profissionais para entregar resultados naturais e impactantes.
                Cada projeto é tratado com dedicação e expertise, garantindo que suas fotos não apenas chamem atenção,
                mas também convertam visualizações em resultados.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#FFD633]">500+</div>
                  <div className="text-sm text-gray-600">Projetos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#FFD633]">98%</div>
                  <div className="text-sm text-gray-600">Satisfação</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#FFD633]">24h</div>
                  <div className="text-sm text-gray-600">Entrega Média</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
