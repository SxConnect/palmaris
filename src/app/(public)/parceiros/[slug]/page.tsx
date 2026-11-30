import Link from "next/link";
import { notFound } from "next/navigation";

const PARCEIROS: Record<string, { title: string; category: string; description: string; products: string[]; catalogs: { name: string; url: string }[] }> = {
  sultools: {
    title: "Sultools",
    category: "Ferramentas e tecnologia para usinagem",
    description:
      "A precisão de cada operação começa pela escolha da ferramenta adequada. Com mais de 20 anos de experiência no mercado, a SULTOOLS é especializada na importação, distribuição e assessoria técnica em ferramentas rotativas de metal duro, oferecendo soluções para diferentes processos e níveis de complexidade na usinagem industrial. Seu portfólio contempla sistemas de fixação, fresamento, furação, rosqueamento, matéria-prima em metal duro e soluções automatizadas para gerenciamento de ferramentas e estoques. As soluções atendem aplicações em centros de usinagem CNC, ferramentarias, fabricação de moldes e matrizes, implantes e próteses, produção seriada e indústria de comunicação visual. Além do fornecimento de ferramentas, a SULTOOLS trabalha com orientação técnica voltada à otimização dos processos de usinagem, buscando maior precisão dimensional, qualidade de acabamento, durabilidade do ferramental e eficiência produtiva. É também distribuidora exclusiva da JJ Tools no Brasil, ampliando o acesso da indústria nacional a tecnologias internacionais de usinagem. SULTOOLS. Precisão em cada detalhe. Tecnologia aplicada à produtividade industrial.",
    products: [
      "Fresas de topo (metal duro)",
      "Brocas e alargadores",
      "Ferramentas de rosqueamento",
      "Gerenciadores de ferramentas (KCLINK)",
      "Insertos e fresas intercambiáveis",
    ],
    catalogs: [
      { name: "Catálogo Sul Tools — Furação (PDF)", url: "/catalogos/sultools-furacao.pdf" },
      { name: "Catálogo JJ Tools — Fresas (PDF)", url: "/catalogos/jjtools-fresas.pdf" },
      { name: "Catálogo KCLINK — Gerenciador (PDF)", url: "/catalogos/kclink-gerenciador.pdf" },
    ],
  },
  pesco: {
    title: "Pesco",
    category: "Engenharia elétrica, automação e controle industrial",
    description:
      "Automação inteligente, integração de sistemas e confiabilidade para a indústria. A PESCO Automação & Controle atua no desenvolvimento e na execução de soluções de engenharia elétrica e automação industrial, combinando conhecimento técnico e tecnologia para atender às necessidades específicas de cada operação. Seu portfólio de serviços contempla projetos elétricos, fabricação e montagem de painéis de automação e controle, quadros de distribuição e proteção, centros de controle de motores (CCM), automação de máquinas, instalações elétricas e redes industriais. A empresa também desenvolve soluções com sistemas supervisórios (SCADA), controladores, acionamentos, servomotores e protocolos de comunicação industrial, possibilitando a integração de equipamentos, sistemas e processos produtivos. Sua atuação envolve todas as etapas do projeto: levantamento das necessidades, análise técnica, desenvolvimento da solução, especificação de componentes, execução, instalação, parametrização, comissionamento e partida dos sistemas. Com uma abordagem personalizada, a PESCO busca entregar soluções que contribuam para a eficiência operacional, confiabilidade dos equipamentos, integração dos processos e modernização da infraestrutura industrial. PESCO. Engenharia e tecnologia conectando processos, máquinas e resultados.",
    products: ["Painéis elétricos (QGBT, CCM, PAC)", "Programação de CLP", "Sistemas supervisórios", "Retrofitting de máquinas", "Redes industriais"],
    catalogs: [{ name: "Catálogo Pesco (PDF)", url: "/catalogos/pesco.pdf" }],
  },
  engezer: {
    title: "Engezer",
    category: "Instrumentação, análise e monitoramento de processos industriais",
    description:
      "Confiabilidade operacional começa com informação precisa. Com aproximadamente 30 anos de experiência, a ENGEZER desenvolve sua atuação no fornecimento de soluções para análise, detecção e medição de gases industriais, petroquímicos e líquidos, atendendo às necessidades de monitoramento, controle e segurança de processos. Seu portfólio reúne equipamentos e tecnologias de fabricantes especializados para aplicações em análise de gases, detecção de gases, monitoramento de emissões, medição de líquidos e acompanhamento de variáveis de processo. Além do fornecimento de equipamentos, oferece suporte técnico especializado, serviços de calibração, engenharia e aplicações, fornecimento de peças de reposição, treinamentos e projetos personalizados. Essas soluções contribuem para o monitoramento de processos industriais, o atendimento às exigências operacionais e ambientais e a melhoria da confiabilidade dos sistemas de produção. Com conhecimento técnico, estrutura especializada e parcerias com fabricantes internacionais, a ENGEZER conecta tecnologia e engenharia às necessidades reais da indústria. ENGEZER. Tecnologia em análise e medição para processos industriais mais seguros e confiáveis.",
    products: ["Analisadores de gases", "Detectores de gases e chama", "Ar-condicionado à prova de explosão", "Monitoramento de emissões (CEMS)", "Análise de líquidos"],
    catalogs: [{ name: "Catálogo Engezer (PDF)", url: "/catalogos/engezer.pdf" }],
  },
};

export default function ParceiroPage({ params }: { params: { slug: string } }) {
  const p = PARCEIROS[params.slug];
  if (!p) notFound();

  return (
    <article className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link href="/" className="text-sm font-semibold text-brand-600 hover:underline">
          ← Voltar
        </Link>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">{p.title}</h1>
        <span className="mt-2 block text-xs font-semibold tracking-wider text-brand-600 uppercase">{p.category}</span>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{p.description}</p>

        <h2 className="mt-8 text-xl font-bold text-slate-900">Produtos</h2>
        <ul className="mt-3 list-disc pl-5 text-slate-700 space-y-1">
          {p.products.map((prod, i) => (
            <li key={i}>{prod}</li>
          ))}
        </ul>

        <h2 className="mt-8 text-xl font-bold text-slate-900">Catálogos para download</h2>
        <ul className="mt-3 space-y-2">
          {p.catalogs.map((cat, i) => (
            <li key={i}>
              <a href={cat.url} className="text-brand-600 font-semibold hover:underline" download>
                📄 {cat.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 border-t border-neutral-200 pt-6">
          <Link href="/" className="text-sm font-semibold text-brand-600 hover:underline">
            ← Voltar para o site
          </Link>
        </div>
      </div>
    </article>
  );
}
