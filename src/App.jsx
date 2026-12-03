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

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estados da Calculadora de Carbono e Biochar
  const [biomassTons, setBiomassTons] = useState(25);
  const [biomassType, setBiomassType] = useState('madeira');
  const [leadName, setLeadName] = useState('');
  const [leadCity, setLeadCity] = useState('');

  // Número comercial da ECOINDU Solutions
  const whatsappNumber = '5567993035810';

  const openWhatsApp = (message) => {
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank');
  };

  // Fatores estimados de conversão (pirólise lenta em escala compacta)
  const factors = {
    madeira: { label: 'Resíduos Madeireiros / Poda', biocharYield: 0.32, co2Factor: 2.65 },
    agricola: { label: 'Resíduos Agrícolas / Casca / Bagaço', biocharYield: 0.28, co2Factor: 2.30 },
    esterco: { label: 'Biomassa Agroindustrial / Cama', biocharYield: 0.35, co2Factor: 2.10 },
  };

  const currentFactor = factors[biomassType];
  const estimatedBiochar = (biomassTons * currentFactor.biocharYield).toFixed(1);
  const estimatedCO2Sequestered = (estimatedBiochar * currentFactor.co2Factor).toFixed(1);
  const treesEquivalent = Math.round(estimatedCO2Sequestered * 7.14);

  const handleSendSimulation = (e) => {
    e.preventDefault();
    const msg = `Olá, Eng. Jair! Fiz uma simulação na Calculadora da ECOINDU Solutions:\n` +
      `• Nome: ${leadName || 'Produtor / Empresa'}\n` +
      `• Cidade/UF: ${leadCity || 'Não informada'}\n` +
      `• Biomassa: ${biomassTons} t/mês (${currentFactor.label})\n` +
      `• Biochar estimado: ${estimatedBiochar} t/mês\n` +
      `• Carbono sequestrado: ${estimatedCO2Sequestered} tCO₂e/mês\n\n` +
      `Gostaria de avaliar a viabilidade de uma unidade compacta de carbonização.`;
    openWhatsApp(msg);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Navegação */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-emerald-500/20">
              E
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                ECOINDU <span className="text-emerald-400 font-semibold">Solutions</span>
              </span>
              <p className="text-[11px] text-slate-400 uppercase tracking-wider">
                Engenharia • Energia • Descarbonização
              </p>
            </div>
          </div>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#offgrid" className="hover:text-emerald-400 transition">Off-Grid & Baterias</a>
            <a href="#solucoes" className="hover:text-emerald-400 transition">Engenharia & Indústria</a>
            <a href="#calculadora" className="hover:text-emerald-400 transition">Calculadora Carbono</a>
            <a href="#autoridade" className="hover:text-emerald-400 transition">Pesquisa & CREA-MS</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => openWhatsApp('Olá, Eng. Jair! Vi o site da ECOINDU Solutions e gostaria de solicitar um atendimento técnico.')}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 transition shadow-lg shadow-emerald-500/20 cursor-pointer"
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
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
            <a href="#offgrid" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-emerald-400">Off-Grid & Baterias</a>
            <a href="#solucoes" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-emerald-400">Engenharia & Indústria</a>
            <a href="#calculadora" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-emerald-400">Calculadora Carbono</a>
            <a href="#autoridade" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-emerald-400">Pesquisa & CREA-MS</a>
            <button
              onClick={() => openWhatsApp('Olá, Eng. Jair! Vi o site da ECOINDU Solutions e gostaria de solicitar um orçamento.')}
              className="w-full bg-emerald-500 text-slate-950 font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 mt-2"
            >
              <PhoneCall className="w-4 h-4" />
              WhatsApp: (67) 99303-5810
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="offgrid" className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/30 via-slate-950 to-slate-950 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
                Alerta Setor Elétrico: Bloqueio de Injeção Fotovoltaica na Rede
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Não perca a energia que o seu telhado já gera. Migre para o{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                  Off-Grid Inteligente.
                </span>
              </h1>

              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
                Com as restrições e cortes de injeção na rede elétrica nacional, sistemas solares puramente On-Grid perdem eficiência financeira. Projetamos o <strong>retrofit com inversores Off-Grid/Híbridos e bancos de baterias</strong> para você armazenar sua própria energia com segurança e autonomia total.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() =>
                    openWhatsApp(
                      'Olá, Eng. Jair! Já tenho sistema solar On-Grid (ou quero instalar) e tenho interesse em orçamento de Inversor Off-Grid e Banco de Baterias.'
                    )
                  }
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-7 py-4 rounded-xl text-base flex items-center justify-center gap-2 transition shadow-xl shadow-emerald-500/20 cursor-pointer"
                >
                  Dimensionar Meu Banco de Baterias
                  <ArrowRight className="w-5 h-5" />
                </button>

                <a
                  href="#calculadora"
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold px-7 py-4 rounded-xl text-base flex items-center justify-center gap-2 transition"
                >
                  <Calculator className="w-5 h-5 text-emerald-400" />
                  Simular Captura de Carbono
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Homologado em Distribuidora Fotovoltaica
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Registro Ativo CREA-MS • Emissão de ART
                </span>
              </div>
            </div>

            {/* Card de Destaque Técnico */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-emerald-400 font-bold">
                      Solução Imediata • Retrofit Solar
                    </p>
                    <h2 className="text-xl font-bold text-white mt-1">
                      Blindagem Contra Cortes na Rede
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <BatteryCharging className="w-6 h-6 text-emerald-400" />
                  </div>
                </div>

                <ul className="space-y-4 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Aproveitamento de Painéis Existentes:</strong> Integramos inversores Off-Grid ou Híbridos ao seu arranjo fotovoltaico atual sem desperdiçar seu investimento.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Zero Bloqueio de Geração:</strong> A energia excedente carrega seu banco de baterias de lítio (LiFePO4) em vez de ser cortada pela concessionária.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Backup Anti-Apagão:</strong> Continuidade operacional para residências de alto padrão, propriedades rurais, comércios e linhas industriais.
                    </span>
                  </li>
                </ul>

                <button
                  onClick={() =>
                    openWhatsApp(
                      'Olá, Eng. Jair! Quero avaliar a conversão do meu sistema On-Grid atual para sistema com Baterias.'
                    )
                  }
                  className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-emerald-400 font-bold py-3.5 rounded-xl text-sm transition cursor-pointer"
                >
                  Solicitar Estudo de Viabilidade →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pilares de Engenharia e Negócios */}
      <section id="solucoes" className="py-20 bg-slate-900/50 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-emerald-400 font-bold text-sm uppercase tracking-wider">
              Portfólio Integrado de Engenharia
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Soluções técnicas para reduzir custos energéticos e gerar receita sustentável
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Pilar 1 */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-7 flex flex-col justify-between hover:border-emerald-500/40 transition">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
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
                  openWhatsApp('Olá, Eng. Jair! Gostaria de cotar inversores Off-Grid e banco de baterias.')
                }
                className="mt-6 text-emerald-400 hover:text-emerald-300 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                Cotar equipamentos e projeto <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pilar 2 */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-7 flex flex-col justify-between hover:border-cyan-500/40 transition">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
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
                  openWhatsApp('Olá, Eng. Jair! Preciso de suporte em projeto elétrico / eficiência energética.')
                }
                className="mt-6 text-cyan-400 hover:text-cyan-300 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                Solicitar atendimento técnico <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Pilar 3 */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-7 flex flex-col justify-between hover:border-emerald-500/40 transition">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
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
      <section id="calculadora" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              {/* Controles */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider">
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
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                    >
                      <option value="madeira">Resíduos Madeireiros / Podas / Eucalipto</option>
                      <option value="agricola">Resíduos Agrícolas / Casca / Bagaço</option>
                      <option value="esterco">Biomassa Agroindustrial / Cama de Aviário</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold mb-2">
                      <span className="text-slate-200">2. Volume Mensal de Biomassa</span>
                      <span className="text-emerald-400 font-bold">{biomassTons} toneladas/mês</span>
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
              <div className="lg:col-span-6 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Resultado Estimado da Planta Compacta
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                    <p className="text-xs text-slate-400">Produção de Biochar</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                      {estimatedBiochar} <span className="text-sm font-normal text-slate-400">t/mês</span>
                    </p>
                  </div>
                  <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-4">
                    <p className="text-xs text-emerald-300">Carbono Sequestrado</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">
                      {estimatedCO2Sequestered} <span className="text-sm font-normal text-emerald-300">tCO₂e</span>
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-400 bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
                  Equivale à preservação de aproximadamente <strong className="text-white">{treesEquivalent} árvores adultas</strong> por mês, além de gerar bioinsumo de alto valor agronômico para retenção hídrica e fertilidade do solo.
                </p>

                <form onSubmit={handleSendSimulation} className="space-y-3 pt-2">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Seu nome ou propriedade"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                    <input
                      type="text"
                      placeholder="Cidade / UF (ex: Campo Grande-MS)"
                      value={leadCity}
                      onChange={(e) => setLeadCity(e.target.value)}
                      className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition cursor-pointer"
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
      <section id="autoridade" className="py-20 bg-slate-900/40 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Currículo Técnico */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" />
                Responsabilidade Técnica & Formação
              </div>

              <h2 className="text-3xl font-extrabold text-white">
                Eletrotécnico Industrial Jair da Silva Junior
              </h2>
              <p className="text-emerald-400 font-semibold text-base">
                Mestre em Eficiência Energética e Sustentabilidade (PPGEES / UFMS) • CREA-MS Ativo
              </p>

              <p className="text-slate-300 text-sm leading-relaxed">
                Atuação integrada entre engenharia elétrica aplicada, sistemas fotovoltaicos Off-Grid/On-Grid, eficiência energética na indústria de transformação do plástico e modelagem de processos termoquímicos (pirólise lenta / carbonização) para aproveitamento de resíduos e descarbonização.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Projetos Elétricos & Emissão de ART (CREA-MS)</span>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex items-center gap-2.5">
                  <BatteryCharging className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Cadastrado em Distribuidora Fotovoltaica</span>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex items-center gap-2.5">
                  <Factory className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Vivência Industrial no Setor de Plásticos</span>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex items-center gap-2.5">
                  <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Pesquisa em Carbonização e Economia Circular</span>
                </div>
              </div>
            </div>

            {/* Card do Artigo Publicado */}
            <div className="lg:col-span-6">
              <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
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
                    className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-emerald-400 font-bold px-4 py-2.5 rounded-xl text-xs transition"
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
      <footer className="bg-slate-950 border-t border-slate-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <strong className="text-slate-300">ECOINDU Solutions</strong> — Engenharia Elétrica, Armazenamento Off-Grid e Descarbonização • Campo Grande - MS
          </div>
          <div>
            Contato Direto: <span className="text-slate-300 font-semibold">(67) 99303-5810</span> • CREA-MS Ativo
          </div>
        </div>
      </footer>
    </div>
  );
}