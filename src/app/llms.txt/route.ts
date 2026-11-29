// Índice editorial das páginas públicas do site principal.
// Atualize as descrições e os links quando o catálogo de cursos mudar.
// Não inclua preços, checkouts, materiais restritos ou URLs de API.
const siteUrl = "https://waldematica.com.br";

export const dynamic = "force-static";

const content = [
  "# Waldemática",
  "",
  "> Site oficial de cursos de Matemática do Professor Wal para ENEM, vestibulares e PROFMAT, com videoaulas, prática orientada e opções de preparação com a Waldemática IA.",
  "",
  `Base URL: ${siteUrl}/`,
  "",
  "O Professor Wal ensina Matemática desde 2001. O site apresenta os cursos e suas condições de acesso. Os planos da Waldemática IA são contratados na própria plataforma; as revisões avulsas de primeira e segunda fases são oferecidas pela Hotmart. Consulte sempre a página oficial e a oferta vigente para confirmar preços, benefícios e condições. A preparação não garante resultados em provas.",
  "",
  "## Cursos e planos de Matemática",
  "",
  `- [Curso Extensivo](${siteUrl}/extensivo): preparação completa para ENEM e vestibulares, com 12 meses de acesso, videoaulas, exercícios, simulados, revisões e Tutor IA.`,
  `- [Curso Semiextensivo](${siteUrl}/curso-semiextensivo): preparação com a grade de 62 módulos de Matemática, seis meses de acesso, materiais, resoluções e Tutor IA.`,
  `- [Plano ENEM](${siteUrl}/plano-enem): trilha específica de Matemática para o ENEM, com nove meses de acesso, aulas, listas, revisões e Tutor IA.`,
  `- [PROFMAT / ENA e PROFMAT Completo](${siteUrl}/curso-profmat): comparação entre a preparação específica para o ENA (seis meses) e o plano PROFMAT Completo (nove meses), com Tutor IA.`,
  `- [Padawan 1 e Padawan 3](${siteUrl}/padawan): opções de reforço de Matemática com um ou três meses de acesso à grade de 62 módulos e ao Tutor IA.`,
  "",
  "## Revisões para vestibulares",
  "",
  `- [Revisão da 1ª Fase](${siteUrl}/revisao-1a-fase): questões objetivas, resoluções comentadas, revisões teóricas e simulados, com foco em Unicamp e Fuvest. Curso avulso sem Waldemática IA.`,
  `- [Revisão da 2ª Fase](${siteUrl}/revisao-2a-fase): questões dissertativas, listas, resoluções em vídeo e acompanhamento humano nas cinco primeiras listas. Curso avulso sem Waldemática IA.`,
  "",
  "## Recursos gratuitos",
  "",
  `- [Cursos grátis](${siteUrl}/cursos-gratis): módulos de Álgebra, Geometria Plana e Trigonometria, com materiais de estudo. O acesso segue o formulário de cadastro do site.`,
  "",
  "## Informações institucionais",
  "",
  `- [Site oficial](${siteUrl}/): apresentação da Waldemática, dos cursos e do Professor Wal.`,
  `- [Política de Privacidade](${siteUrl}/politica-de-privacidade): informações sobre tratamento de dados pessoais.`,
  `- [Termos de Uso](${siteUrl}/termos-de-uso): condições de utilização dos serviços educacionais.`,
  "",
  "## Outros sites públicos da Waldemática",
  "",
  "- [Blog Waldemática](https://blog.waldematica.com.br/): artigos didáticos de Matemática e preparação para provas.",
  "- [Waldemática Ferramentas](https://blog.waldematica.com.br/ferramentas/): calculadoras gratuitas e explicações matemáticas.",
  "- [Waldemática IA](https://ia.waldematica.com.br/): página pública da plataforma de estudos com Tutor IA e acompanhamento de progresso.",
  "",
].join("\n");

export function GET(): Response {
  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
