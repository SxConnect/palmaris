import Link from "next/link";
import { notFound } from "next/navigation";

const PARCEIROS: Record<string, { title: string; category: string; description: string; products: string[]; catalogs: { name: string; url: string }[] }> = {
  sultools: {
    title: "Sultools",
    category: "Ferramentas de Usinagem",
    description:
      "Soluções para operações de usinagem e manufatura, com um portfólio especializado em ferramentas rotativas de metal duro, fresamento, furação, rosqueamento, sistemas de fixação e acessórios de alta precisão. Complementando a linha de ferramentas, oferece soluções para gerenciamento automatizado de estoques e controle de ferramentas, contribuindo para a eficiência operacional, padronização de processos e produtividade industrial.",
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
    category: "Automação & Controle",
    description:
      "Soluções completas em automação e infraestrutura elétrica industrial, incluindo projetos, fabricação e montagem de painéis elétricos, centros de controle de motores, sistemas de supervisão, redes industriais, instalações e modernização de máquinas e equipamentos.",
    products: ["Painéis elétricos (QGBT, CCM, PAC)", "Programação de CLP", "Sistemas supervisórios", "Retrofitting de máquinas", "Redes industriais"],
    catalogs: [{ name: "Catálogo Pesco (PDF)", url: "/catalogos/pesco.pdf" }],
  },
  engezer: {
    title: "Engezer",
    category: "Engenharia e Equipamentos",
    description:
      "Soluções para análise, medição e detecção de gases e líquidos, monitoramento ambiental, controle de emissões, eficiência em combustão e segurança de processos industriais. Além do fornecimento de equipamentos, contempla serviços de engenharia, calibração, manutenção, instalação, comissionamento e suporte técnico especializado.",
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
