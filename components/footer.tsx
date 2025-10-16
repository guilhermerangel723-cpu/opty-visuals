import { Instagram, MessageCircle, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold text-[#FFD633] mb-4">Opty Visuals</h3>
            <p className="text-gray-400 mb-4 max-w-md">
              Transformando suas fotos em imagens que vendem. Edição profissional com qualidade, rapidez e confiança.
            </p>
            <div className="flex gap-4">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#FFD633]/10 rounded-full flex items-center justify-center hover:bg-[#FFD633]/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-[#FFD633]" />
              </a>
              <a
                href="https://instagram.com/optyvisuals"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#FFD633]/10 rounded-full flex items-center justify-center hover:bg-[#FFD633]/20 transition-colors"
              >
                <Instagram className="w-5 h-5 text-[#FFD633]" />
              </a>
              <a
                href="mailto:contato@optyvisuals.com"
                className="w-10 h-10 bg-[#FFD633]/10 rounded-full flex items-center justify-center hover:bg-[#FFD633]/20 transition-colors"
              >
                <Mail className="w-5 h-5 text-[#FFD633]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-[#FFD633]">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-[#FFD633] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#planos" className="text-gray-400 hover:text-[#FFD633] transition-colors">
                  Planos
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-400 hover:text-[#FFD633] transition-colors">
                  Portfólio
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-gray-400 hover:text-[#FFD633] transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#contato" className="text-gray-400 hover:text-[#FFD633] transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-[#FFD633]">Serviços</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Edição de Produtos</li>
              <li>Fotografia Imobiliária</li>
              <li>Retratos Profissionais</li>
              <li>Edição de Moda</li>
              <li>Remoção de Fundo</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#FFD633]/20 pt-8 text-center text-gray-400">
          <p>© 2025 Opty Visuals — Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
