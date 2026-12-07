import React, { useState } from 'react';
import {
  BatteryCharging,
  Zap,
  Leaf,
  Award,
  Factory,
  Sprout,
  Calculator,
  PhoneCall,
  ExternalLink,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Menu,
  X,
  FileText
} from 'lucide-react';

// Componente Vetorial da Logo Oficial ECOINDU Solutions (Opção 1 - Hexágono + Folha + Raio)
function EcoinduLogo({ className = "w-11 h-11" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo ECOINDU Solutions"
    >
      <defs>
        <linearGradient id="leafGrad" x1="20" y1="20" x2="50" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
        <linearGradient id="boltGrad" x1="45" y1="22" x2="78" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Hexágono Externo */}
      <polygon
        points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
        fill="#0B1120"
        stroke="#22C55E"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* Folha Estilizada (Lado Esquerdo) */}
      <path
        d="M47 21C30 27 22 43 24 61C25 69 32 76 43 80L47 68V21Z"
        fill="url(#leafGrad)"
      />
      {/* Nervuras da Folha */}
      <path d="M47 36L31 28" stroke="#0B1120" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M47 50L25 41" stroke="#0B1120" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M47 64L26 57" stroke="#0B1120" strokeWidth="2.5" strokeLinecap="round" />

      {/* Raio Solar Dourado (Lado Direito) */}
      <path
        d="M66 22L43 54H56L45 81L76 47H61L66 22Z"
        fill="url(#boltGrad)"
      />
      {/* Detalhe Geométrico da Folha Solar à Direita */}
      <path
        d="M72 55C70 67 62 76 52 80L64 62L72 55Z"
        fill="#F59E0B"
        fillOpacity="0.85"
      />
    </svg>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estados da Calculadora de Carbono e Biochar
  const [biomassTons, setBiomassTons] = useState(25);
  const [biomassType, setBiomassType] = useState('madeira');
  const [leadName, setLeadName] = useState('');
  const [leadCity, setLeadCity] = useState('');

  // Número comercial da ECOINDU Solutions
  const whatsappNumber = '5567993035810';

  const openWhatsApp = (message: string) => {
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank');
  };

  // Fatores estimados de conversão (pirólise lenta em escala compacta)
  const factors: Record<string, { label: string; biocharYield: number; co2Factor: number }> = {
    madeira: { label: 'Resíduos Madeireiros / Poda', biocharYield: 0.32, co2Factor: 2.65 },
    agricola: { label: 'Resíduos Agrícolas / Casca / Bagaço', biocharYield: 0.28, co2Factor: 2.30 },
    esterco: { label: 'Biomassa Agroindustrial / Cama', biocharYield: 0.35, co2Factor: 2.10 },
  };

  const currentFactor = factors[biomassType];
  const estimatedBiochar = (biomassTons * currentFactor.biocharYield).toFixed(1);
  const estimatedCO2Sequestered = (Number(estimatedBiochar) * currentFactor.co2Factor).toFixed(1);
  const treesEquivalent = Math.round(Number(estimatedCO2Sequestered) * 7.14);

  const handleSendSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá! Fiz uma simulação na Calculadora da ECOINDU Solutions:\n` +
      `• Nome: ${leadName || 'Produtor / Empresa'}\n` +
      `• Cidade/UF: ${leadCity || 'Não informada'}\n` +
      `• Biomassa: ${biomassTons} t/mês (${currentFactor.label})\n` +
      `• Biochar estimado: ${estimatedBiochar} t/mês\n` +
      `• Carbono sequestrado: ${estimatedCO2Sequestered} tCO₂e/mês\n\n` +
      `Gostaria de avaliar a viabilidade de uma unidade compacta de carbonização.`;
    openWhatsApp(msg);
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 font-sans selection:bg-emerald-500 selection:text-[#0B1120]">
      {/* Navegação */}
      <header className="sticky top-0 z-50 bg-[#0B1120]/90 backdrop-blur-lg border-b border-emerald-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3.5 group">
            <EcoinduLogo className="w-12 h-12 transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(34,197,94,0.25)]" />
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-black text-2xl tracking-tight text-white">
                  ECOINDU
                </span>
                <span className="font-bold text-sm uppercase tracking-[0.2em] text-emerald-400">
                  Solutions
                </span>
              </div>
              <p className="text-[11px] text-slate-400 tracking-wider">
                Energia Off-Grid • Consultoria • Descarbonização
              </p>
            </div>
          </a>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#offgrid" className="hover:text-amber-400 transition">Off-Grid & Baterias</a>
            <a href="#solucoes" className="hover:text-emerald-400 transition">Projetos & Indústria</a>
            <a href="#calculadora" className="hover:text-emerald-400 transition">Calculadora Carbono</a>
            <a href="#autoridade" className="hover:text-emerald-400 transition">Pesquisa & CREA-MS</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => openWhatsApp('Olá! Vi o site da ECOINDU Solutions e gostaria de conversar com um consultor.')}
              className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-[#0B1120] font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 transition shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              Falar com Consultor
            </button>
          </div>

          {/* Botão Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0F172A] border-b border-emerald-500/20 px-4 pt-3 pb-6 space-y-3">
            <a href="#offgrid" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-amber-400">Off-Grid & Baterias</a>
            <a href="#solucoes" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-emerald-400">Projetos & Indústria</a>
            <a href="#calculadora" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-emerald-400">Calculadora Carbono</a>
            <a href="#autoridade" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-emerald-400">Pesquisa & CREA-MS</a>
            <button
              onClick={() => openWhatsApp('Olá! Vi o site da ECOINDU Solutions e gostaria de conversar com um consultor.')}
              className="w-full bg-emerald-500 text-[#0B1120] font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 mt-2"
            >
              <PhoneCall className="w-4 h-4" />
              WhatsApp: (67) 99303-5810
            </button>
          </div>
        )}
      </header>

      {/* Hero Section com Foto de Painéis Solares ao Entardecer */}
      <section id="offgrid" className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
        {/* Foto de Fundo (ajuste para .jpg caso tenha renomeado com .jpg) */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-35 -z-20"
          style={{ backgroundImage: "url('/images/hero-solar.jpg')" }}
        />
        {/* Camadas de degradê da paleta oficial para leitura perfeita */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120] via-[#0B1120]/85 to-[#0B1120]/60 -z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-[#0B1120]/75 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 backdrop-blur-sm border border-amber-500/40 text-amber-300 text-xs font-semibold">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                Alerta Setor Elétrico: Bloqueio de Injeção Fotovoltaica na Rede
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] drop-shadow-sm">
                Não perca a energia que o seu telhado já gera. Migre para o{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-400 to-amber-400">
                  Off-Grid Inteligente.
                </span>
              </h1>

              <p className="text-lg text-slate-200 leading-relaxed max-w-2xl">
                Com as restrições e cortes de injeção na rede elétrica nacional, sistemas solares puramente On-Grid perdem eficiência financeira. Projetamos o <strong className="text-white">retrofit com inversores Off-Grid/Híbridos e bancos de baterias</strong> para você armazenar sua própria energia com segurança e autonomia total.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() =>
                    openWhatsApp(
                      'Olá! Já tenho sistema solar On-Grid (ou quero instalar) e tenho interesse em orçamento de Inversor Off-Grid e Banco de Baterias.'
                    )
                  }
                  className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-yellow-300 text-[#0B1120] font-extrabold px-7 py-4 rounded-xl text-base flex items-center justify-center gap-2 transition shadow-xl shadow-amber-500/25 cursor-pointer"
                >
                  Dimensionar Meu Banco de Baterias
                  <ArrowRight className="w-5 h-5" />
                </button>

                <a
                  href="#calculadora"
                  className="bg-[#111827]/85 hover:bg-[#1E293B] backdrop-blur-md border border-emerald-500/40 text-white font-semibold px-7 py-4 rounded-xl text-base flex items-center justify-center gap-2 transition"
                >
                  <Calculator className="w-5 h-5 text-emerald-400" />
                  Simular Captura de Carbono
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Homologado em Distribuidora Fotovoltaica
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  Registro Ativo CREA-MS • Emissão de ART
                </span>
              </div>
            </div>

            {/* Card de Destaque Técnico */}
            <div className="lg:col-span-5">
              <div className="bg-[#111827]/85 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-green-400 to-amber-400" />

                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                      Solução Imediata • Retrofit Solar
                    </p>
                    <h2 className="text-xl font-bold text-white mt-1">
                      Blindagem Contra Cortes na Rede
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center">
                    <BatteryCharging className="w-6 h-6 text-amber-400" />
                  </div>
                </div>

                <ul className="space-y-4 text-sm text-slate-200">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Aproveitamento de Painéis Existentes:</strong> Integramos inversores Off-Grid ou Híbridos ao seu arranjo fotovoltaico atual sem desperdiçar seu investimento.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Zero Bloqueio de Geração:</strong> A energia excedente carrega seu banco de baterias de lítio (LiFePO4) em vez de ser cortada pela concessionária.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Backup Anti-Apagão:</strong> Continuidade operacional para residências de alto padrão, propriedades rurais, comércios e linhas industriais.
                    </span>
                  </li>
                </ul>

                <button
                  onClick={() =>
                    openWhatsApp(
                      'Olá! Quero avaliar a conversão do meu sistema On-Grid atual para sistema com Baterias.'
                    )
                  }
                  className="w-full bg-[#1E293B]/90 hover:bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold py-3.5 rounded-xl text-sm transition cursor-pointer"
                >
                  Solicitar Estudo de Viabilidade →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pilares de Soluções e Negócios */}
      <section id="solucoes" className="py-20 bg-[#0F172A]/70 border-y border-emerald-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-emerald-400 font-bold text-sm uppercase tracking-wider">
              Portfólio Integrado de Soluções
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Consultoria técnica para reduzir custos energéticos e gerar receita sustentável
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Pilar 1 */}
            <div className="bg-[#0B1120] border border-slate-800 hover:border-amber-500/40 rounded-2xl p-7 flex flex-col justify-between transition group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-105 transition">
                  <BatteryCharging className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Sistemas Off-Grid & Armazenamento (BESS)
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Fornecimento e dimensionamento de inversores Off-Grid, controladores e bancos de baterias estacionárias/lítio. Ideal para quem já possui energia solar On-Grid e busca independência da rede ou atendimento em áreas remotas.
                </p>
              </div>
              <button
                onClick={() =>
                  openWhatsApp('Olá! Gostaria de cotar inversores Off-Grid e banco de baterias.')
                }
                className="mt-6 text-amber-400 hover:text-amber-300 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                Cotar equipamentos e projeto <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pilar 2 */}
            <div className="bg-[#0B1120] border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-7 flex flex-col justify-between transition group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition">
                  <Factory className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Projetos Elétricos & Eficiência Industrial
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Projetos elétricos comerciais e industriais, parametrização de acionamentos e inversores de frequência, correção de fator de potência, diagnóstico energético e experiência prática aplicada na indústria de transformação do plástico.
                </p>
              </div>
              <button
                onClick={() =>
                  openWhatsApp('Olá! Preciso de suporte em projeto elétrico / eficiência energética.')
                }
                className="mt-6 text-emerald-400 hover:text-emerald-300 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                Solicitar atendimento técnico <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pilar 3 */}
            <div className="bg-[#0B1120] border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-7 flex flex-col justify-between transition group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition">
                  <Sprout className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Carbonização Lenta & Biochar Rural
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Implantação de sistemas compactos de pirólise lenta dimensionados para pequenos produtores rurais. Transforme passivos de biomassa em biocarvão (biochar) condicionador de solo e ativos de remoção de carbono.
                </p>
              </div>
              <a
                href="#calculadora"
                className="mt-6 text-emerald-400 hover:text-emerald-300 text-sm font-bold inline-flex items-center gap-1.5"
              >
                Simular na calculadora <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Calculadora Interativa de Captura de Carbono */}
      <section id="calculadora" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#0B1120] border border-emerald-500/25 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              {/* Controles */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <Leaf className="w-3.5 h-3.5" />
                  Simulador ECOINDU • Pequena Escala Rural
                </div>
                <h2 className="text-3xl font-extrabold text-white">
                  Calculadora de Captura de Carbono e Biochar
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Estime o potencial de geração de biocarvão e sequestro equivalente de CO₂ a partir dos resíduos de biomassa da sua propriedade ou agroindústria utilizando nosso modelo de carbonização lenta.
                </p>

                <div className="space-y-5 pt-2">
                  <div>
                    <label className="block text-sm font-semibold text-slate-200 mb-2">
                      1. Tipo de Biomassa Disponível
                    </label>
                    <select
                      value={biomassType}
                      onChange={(e) => setBiomassType(e.target.value)}
                      className="w-full bg-[#0B1120] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="madeira">Resíduos Madeireiros / Podas / Eucalipto</option>
                      <option value="agricola">Resíduos Agrícolas / Casca / Bagaço</option>
                      <option value="esterco">Biomassa Agroindustrial / Cama de Aviário</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold mb-2">
                      <span className="text-slate-200">2. Volume Mensal de Biomassa</span>
                      <span className="text-amber-400 font-bold">{biomassTons} toneladas/mês</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="150"
                      step="5"
                      value={biomassTons}
                      onChange={(e) => setBiomassTons(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-slate-500 mt-1">
                      <span>5 t/mês (Pequeno Produtor)</span>
                      <span>150 t/mês (Agroindústria)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Resultados + Envio de Lead */}
              <div className="lg:col-span-6 bg-[#0B1120] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Resultado Estimado da Planta Compacta
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#111827] border border-amber-500/25 rounded-xl p-4">
                    <p className="text-xs text-amber-300">Produção de Biochar</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                      {estimatedBiochar} <span className="text-sm font-normal text-slate-400">t/mês</span>
                    </p>
                  </div>
                  <div className="bg-emerald-950/40 border border-emerald-500/35 rounded-xl p-4">
                    <p className="text-xs text-emerald-300">Carbono Sequestrado</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">
                      {estimatedCO2Sequestered} <span className="text-sm font-normal text-emerald-300">tCO₂e</span>
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-400 bg-[#111827]/80 p-3.5 rounded-lg border border-slate-800">
                  Equivale à preservação de aproximadamente <strong className="text-white">{treesEquivalent} árvores adultas</strong> por mês, além de gerar bioinsumo de alto valor agronômico para retenção hídrica e fertilidade do solo.
                </p>

                <form onSubmit={handleSendSimulation} className="space-y-3 pt-2">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Seu nome ou propriedade"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      className="bg-[#111827] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                    <input
                      type="text"
                      placeholder="Cidade / UF (ex: Campo Grande-MS)"
                      value={leadCity}
                      onChange={(e) => setLeadCity(e.target.value)}
                      className="bg-[#111827] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-[#0B1120] font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-emerald-500/20"
                  >
                    Receber Estudo Técnico no WhatsApp
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Autoridade Técnica e Acadêmica */}
      <section id="autoridade" className="py-20 bg-[#0F172A]/50 border-t border-emerald-500/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Currículo Técnico */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" />
                Responsabilidade Técnica & Formação
              </div>

              <h2 className="text-3xl font-extrabold text-white">
                Jair da Silva Junior
              </h2>
              <p className="text-emerald-400 font-semibold text-base">
                Mestre em Eficiência Energética e Sustentabilidade (PPGEES / UFMS) • Eletrotécnico Industrial • CREA-MS Ativo
              </p>

              <p className="text-slate-300 text-sm leading-relaxed">
                Consultoria especializada integrando sistemas fotovoltaicos Off-Grid/On-Grid, projetos elétricos, eficiência energética na indústria de transformação do plástico e modelagem de processos termoquímicos (pirólise lenta / carbonização) para aproveitamento de resíduos e descarbonização.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                <div className="bg-[#0B1120] border border-slate-800 p-3.5 rounded-xl flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Projetos Elétricos & Emissão de ART (CREA-MS)</span>
                </div>
                <div className="bg-[#0B1120] border border-slate-800 p-3.5 rounded-xl flex items-center gap-2.5">
                  <BatteryCharging className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Cadastrado em Distribuidora Fotovoltaica</span>
                </div>
                <div className="bg-[#0B1120] border border-slate-800 p-3.5 rounded-xl flex items-center gap-2.5">
                  <Factory className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Vivência Industrial no Setor de Plásticos</span>
                </div>
                <div className="bg-[#0B1120] border border-slate-800 p-3.5 rounded-xl flex items-center gap-2.5">
                  <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Pesquisa em Carbonização e Economia Circular</span>
                </div>
              </div>
            </div>

            {/* Card do Artigo Publicado */}
            <div className="lg:col-span-6">
              <div className="bg-[#0B1120] border border-emerald-500/30 rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-bold">
                    Publicação Científica Recente • 2026
                  </span>
                  <FileText className="w-5 h-5 text-emerald-400" />
                </div>

                <h3 className="text-xl font-bold text-white leading-snug">
                  “Usina de carbonização e cadeias produtivas de reciclagem para eliminação do aterro sanitário em Campo Grande-MS”
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">
                  Estudo técnico-científico publicado na Revista Interações (UCDB) avaliando a viabilidade da carbonização e integração de cadeias produtivas de reciclagem para valorização energética e eliminação de passivos em aterros sanitários.
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800">
                  <span className="text-xs font-mono text-slate-400">
                    DOI: 10.20435/inter.v27i1.5385
                  </span>
                  <a
                    href="https://doi.org/10.20435/inter.v27i1.5385"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#111827] hover:bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold px-4 py-2.5 rounded-xl text-xs transition"
                  >
                    Acessar Artigo Publicado
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="bg-[#0B1120] border-t border-emerald-500/15 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <EcoinduLogo className="w-8 h-8" />
            <div>
              <strong className="text-white">ECOINDU Solutions</strong> — Energia Off-Grid, Projetos Elétricos e Descarbonização • Campo Grande - MS
            </div>
          </div>
          <div>
            Consultor: <span className="text-amber-400 font-semibold">(67) 99303-5810</span> • CREA-MS Ativo
          </div>
        </div>
      </footer>
    </div>
  );
}