export default function JCTISolucoes() {
  const services = [
    {
      title: 'Suporte Técnico',
      description: 'Atendimento remoto e presencial para empresas.',
    },
    {
      title: 'Infraestrutura de Redes',
      description: 'Configuração de redes corporativas, Wi‑Fi e servidores.',
    },
    {
      title: 'Firewall e VPN',
      description: 'Proteção e acesso seguro para sua empresa.',
    },
    {
      title: 'Backup e Segurança',
      description: 'Soluções de backup automatizado e proteção de dados.',
    },
    {
      title: 'Microsoft 365',
      description: 'Implantação e suporte para serviços em nuvem.',
    },
    {
      title: 'Consultoria em TI',
      description: 'Planejamento e otimização do ambiente tecnológico.',
    },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900 scroll-smooth">
      <header className="bg-black text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/logo-jcti.png"
              alt="JCTI Soluções"
              className="h-32 w-auto"
            />

            <div>
              <h1 className="text-2xl font-bold tracking-wide text-blue-400">
                JCTI Soluções
              </h1>

              <p className="text-sm text-gray-400">
                Soluções corporativas em TI
              </p>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#inicio" className="hover:text-yellow-400 transition">Início</a>
            <a href="#servicos" className="hover:text-yellow-400 transition">Serviços</a>
            <a href="#sobre" className="hover:text-yellow-400 transition">Sobre</a>
            <a href="#contato" className="hover:text-yellow-400 transition">Contato</a>
          </nav>
        </div>
      </header>

      <section
        id="inicio"
        className="bg-gradient-to-br from-black via-slate-950 to-blue-950 text-white py-28"
      >
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="bg-blue-500 text-black px-4 py-2 rounded-full text-sm font-semibold">
              Soluções em TI para empresas
            </span>

            <h2 className="text-5xl md:text-6xl font-bold leading-tight mt-8">
              Sua infraestrutura de TI mais segura e eficiente
            </h2>

            <p className="mt-8 text-lg text-gray-300 leading-relaxed">
              Especialistas em suporte técnico, servidores, redes corporativas,
              firewall, cloud e segurança da informação.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://wa.me/5547997004029"
                className="bg-blue-500 text-black px-7 py-4 rounded-2xl font-bold shadow-2xl hover:scale-105 transition"
              >
                Falar no WhatsApp
              </a>

              <a
                href="#servicos"
                className="border border-white px-7 py-4 rounded-2xl hover:bg-white hover:text-black transition"
              >
                Conhecer serviços
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="bg-white/10 backdrop-blur rounded-3xl p-7 shadow-2xl">
              <h3 className="text-2xl font-bold">Suporte</h3>
              <p className="mt-3 text-gray-300 text-sm">
                Atendimento rápido para empresas.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-3xl p-7 shadow-2xl">
              <h3 className="text-2xl font-bold">Cloud</h3>
              <p className="mt-3 text-gray-300 text-sm">
                Microsoft 365 e serviços em nuvem.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-3xl p-7 shadow-2xl">
              <h3 className="text-2xl font-bold">Segurança</h3>
              <p className="mt-3 text-gray-300 text-sm">
                Firewall, VPN e proteção corporativa.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-3xl p-7 shadow-2xl">
              <h3 className="text-2xl font-bold">Servidores</h3>
              <p className="mt-3 text-gray-300 text-sm">
                Windows Server e ambientes Linux.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-5xl font-bold">Nossos Serviços</h2>
            <p className="mt-6 text-gray-600 text-lg">
              Soluções completas para modernizar e proteger a infraestrutura da sua empresa.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-3xl p-8 shadow-md hover:-translate-y-2 hover:shadow-2xl transition duration-300"
              >
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <p className="mt-5 text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold">Sobre a JCTI Soluções</h2>

          <p className="mt-8 text-lg text-gray-600 leading-relaxed">
            A JCTI Soluções atua oferecendo suporte e infraestrutura de TI para empresas
            que buscam estabilidade, segurança e alto desempenho em seus ambientes tecnológicos.
          </p>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Trabalhamos com atendimento especializado, implantação de soluções corporativas
            e suporte contínuo para garantir maior produtividade ao seu negócio.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gray-100 rounded-3xl p-8">
              <h3 className="text-4xl font-bold">+100</h3>
              <p className="mt-3 text-gray-600">Atendimentos realizados</p>
            </div>

            <div className="bg-gray-100 rounded-3xl p-8">
              <h3 className="text-4xl font-bold">24/7</h3>
              <p className="mt-3 text-gray-600">Monitoramento e suporte</p>
            </div>

            <div className="bg-gray-100 rounded-3xl p-8">
              <h3 className="text-4xl font-bold">100%</h3>
              <p className="mt-3 text-gray-600">Foco em segurança e estabilidade</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-blue-500 text-black">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold">
            Precisando modernizar sua infraestrutura?
          </h2>

          <p className="mt-6 text-lg max-w-3xl mx-auto">
            Entre em contato agora e receba uma avaliação técnica personalizada para sua empresa.
          </p>

          <a
            href="https://wa.me/5547997004029"
            className="inline-block mt-10 bg-black text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
          >
            Solicitar orçamento
          </a>
        </div>
      </section>

      <section id="contato" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <h2 className="text-5xl font-bold">Contato</h2>
            <p className="mt-6 text-gray-400 text-lg">
              Atendimento remoto e presencial para empresas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold">Telefone</h3>
              <p className="mt-4 text-gray-300">(47) 99700‑4029</p>
            </div>

            <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold">Website</h3>
              <p className="mt-4 text-gray-300">jctisolucoes.com.br</p>
            </div>

            <div className="bg-white/5 rounded-3xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold">Suporte</h3>
              <p className="mt-4 text-gray-300">Atendimento corporativo especializado</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-950 text-gray-500 py-8 text-center text-sm">
        © 2026 JCTI Soluções — Todos os direitos reservados.
      </footer>
    </div>
  )
}
