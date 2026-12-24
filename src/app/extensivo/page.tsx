import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./extensivo.module.css";
import SiteHeader from "../components/site-header";
import PlanOfferPanel from "../components/plan-offer-panel";
import ViradaBanner from "../components/virada-banner";

export const metadata: Metadata = {
  title: "Curso Extensivo de Matemática para ENEM e Vestibulares",
  description:
    "Curso Extensivo Waldemática IA: 12 meses de acesso, toda a Matemática, videoaulas, Tutor IA, listas resolvidas, simulados e revisão da 1ª e 2ª fases.",
  alternates: {
    canonical: "/extensivo",
  },
  openGraph: {
    images: [{ url: "/og/extensivo", width: 1200, height: 630, alt: "Waldemática — extensivo" }],
    type: "website",
    url: "/extensivo",
    title: "Curso Extensivo de Matemática para ENEM e Vestibulares",
    description:
      "Preparação completa em Matemática para ENEM e vestibulares com trilha estruturada, prática orientada, revisões e Waldemática IA.",
  },
  twitter: {
    images: ["/og/extensivo"],
    card: "summary_large_image",
    title: "Curso Extensivo de Matemática para ENEM e Vestibulares",
    description:
      "Preparação completa em Matemática para ENEM e vestibulares com trilha estruturada, prática orientada, revisões e Waldemática IA.",
  },
};

const checkoutUrl =
  "https://ia.waldematica.com.br/checkout/extensivo";

const benefits = [
  {
    icon: "◎",
    title: "Trilha estruturada",
    text: "Você sabe o que estudar e em qual ordem avançar ao longo da preparação.",
  },
  {
    icon: "✦",
    title: "Waldemática IA",
    text: "Tutor IA, acompanhamento de progresso e apoio inteligente durante a jornada.",
  },
  {
    icon: "≡",
    title: "Aulas + prática",
    text: "Explicações diretas ao ponto combinadas com exercícios selecionados.",
  },
  {
    icon: "↗",
    title: "Evolução acompanhada",
    text: "Seu progresso ajuda a orientar os próximos passos da preparação.",
  },
];

const idealFor = [
  "Quem quer construir uma preparação completa em Matemática.",
  "Quem precisa de organização para não estudar assuntos de forma solta.",
  "Quem busca ENEM e vestibulares com uma base sólida e prática estratégica.",
  "Quem quer combinar aulas, exercícios, avaliações e acompanhamento inteligente.",
];

const included = [
  "Aulas de Matemática organizadas em uma trilha de estudos.",
  "Exercícios de aplicação e listas selecionadas.",
  "Avaliações para acompanhar o domínio dos conteúdos.",
  "Waldemática IA com Tutor IA e acompanhamento de progresso.",
  "Plano de estudos organizado para orientar sua preparação.",
  "Resoluções das Listas de Exercícios em vídeo e resoluções comentadas de vestibulares.",
  "Simulados especiais, Revisão Geral Teórica e Matemática Básica.",
  "Revisão ENEM, revisões para provas objetivas e Curso de Revisão da 2ª Fase (questões dissertativas).",
];


const courseTopics = [
  {
    number: "01",
    title: "Álgebra",
    icon: "∑",
    topics: [
      "Produtos Notáveis e Fatoração",
      "Potenciação e Radiciação",
      "Razão e Proporção",
      "Porcentagem e Juros",
      "Teoria dos Conjuntos",
      "Conjuntos Numéricos",
      "M.M.C. e M.D.C.",
      "Conceito inicial de Funções",
      "Função do 1º Grau",
      "Função do 2º Grau",
      "Inequações",
      "Função Modular",
      "Função Composta",
      "Função Inversa",
      "Função Exponencial",
      "Função Logarítmica",
      "P.A.",
      "P.G.",
      "Matrizes",
      "Determinantes",
      "Sistemas Lineares",
      "Fatorial e Binômio de Newton",
      "Análise Combinatória",
      "Probabilidade",
      "Números Complexos",
      "Polinômios",
      "Estatística Básica",
    ],
  },
  {
    number: "02",
    title: "Geometria Plana",
    icon: "△",
    topics: [
      "Ângulos",
      "Paralelismo",
      "Triângulos",
      "Pontos Notáveis de um Triângulo",
      "Quadriláteros Notáveis",
      "Ângulos na Circunferência",
      "Polígonos Convexos e Regulares",
      "Teorema de Tales",
      "Semelhança de Triângulos",
      "Relações Métricas no Triângulo Retângulo",
      "Relações Métricas na Circunferência",
      "Áreas Elementares",
      "Áreas Circulares",
    ],
  },
  {
    number: "03",
    title: "Trigonometria",
    icon: "θ",
    topics: [
      "Razões Trigonométricas no Triângulo Retângulo",
      "Identidades Trigonométricas",
      "Medidas de Arcos e Ângulos",
      "Circunferência Trigonométrica",
      "Lei dos Senos",
      "Lei dos Cossenos",
      "Soma e Diferença de Arcos",
      "Arco Duplo",
      "Equações e Inequações Trigonométricas",
      "Funções Trigonométricas",
    ],
  },
  {
    number: "04",
    title: "Geometria Analítica",
    icon: "⌖",
    topics: [
      "Introdução à Geometria Analítica",
      "Distância entre 2 pontos e Ponto Médio",
      "Condição de Alinhamento de 3 pontos",
      "Área dos Polígonos",
      "Estudo da Reta",
      "Estudo da Circunferência",
      "Posições Relativas",
      "Distância de Ponto à Reta",
      "Desigualdades e Inequações",
      "Estudo da Elipse",
      "Estudo da Parábola",
      "Estudo da Hipérbole",
    ],
  },
  {
    number: "05",
    title: "Geometria Espacial",
    icon: "◇",
    topics: [
      "Geometria de Posição",
      "Estudo dos Poliedros",
      "Prismas",
      "Paralelepípedos",
      "Cubos",
      "Pirâmides",
      "Tetraedros",
      "Cilindros",
      "Cones",
      "Esferas",
      "Estudo dos Troncos",
      "Circunscrição e Inscrição de Sólidos",
    ],
  },
];

const steps = [
  {
    number: "01",
    title: "Aprenda",
    text: "Estude a teoria necessária com explicações objetivas e organizadas.",
  },
  {
    number: "02",
    title: "Pratique",
    text: "Resolva exercícios para transformar conteúdo em domínio real.",
  },
  {
    number: "03",
    title: "Consolide",
    text: "Avance pelas listas selecionadas e fortaleça os pontos essenciais.",
  },
  {
    number: "04",
    title: "Avalie",
    text: "Verifique seu desempenho e identifique o que merece mais atenção.",
  },
  {
    number: "05",
    title: "Evolua",
    text: "Use seu progresso e o apoio da plataforma para continuar avançando.",
  },
];

const testimonials = [
  {
    name: "Ana Carolina Simões",
    result: "Direito — São Francisco / USP",
    image: "/depoimentos/ana-carolina.jpg",
  },
  {
    name: "Arthur R. Teixeira",
    result: "Engenharia Mecânica — Politécnica / USP",
    image: "/depoimentos/arthur-teixeira.jpg",
  },
  {
    name: "Carla Xavier",
    result: "Odontologia — Unicamp",
    image: "/depoimentos/carla-xavier.jpg",
  },
];

const faqs = [
  {
    question: "O Extensivo inclui a Waldemática IA e o Tutor IA?",
    answer:
      "Sim. Durante os 12 meses de acesso, você estuda na Waldemática IA, com trilha organizada, aulas, PDFs, acompanhamento do progresso e a Lia, seu Tutor IA.",
  },
  {
    question: "O Curso de Revisão da 2ª Fase está incluído?",
    answer:
      "Sim. O Extensivo inclui, dentro da Waldemática IA, o Curso de Revisão da 2ª Fase, com questões dissertativas. Também inclui revisões para provas objetivas, Revisão ENEM, simulados e as demais coleções especiais.",
  },
  {
    question: "Posso acessar as resoluções das listas e simulados?",
    answer:
      "Sim. O plano inclui vídeos de resoluções das listas, resoluções comentadas, simulados especiais, Matemática Básica e Revisão Geral Teórica.",
  },
  {
    question: "Como funciona o parcelamento?",
    answer:
      "O valor à vista é R$ 459,00. A simulação do Mercado Pago para 12 parcelas, com a taxa de parcelamento repassada ao comprador, é de 12× R$ 46,71. Valores, condições e disponibilidade de parcelas são confirmados pelo Mercado Pago antes da compra.",
  },
  {
    question: "Quando o acesso à plataforma é liberado?",
    answer:
      "Após a confirmação do pagamento, você recebe no e-mail usado na compra as instruções para acessar a Waldemática IA e definir sua senha. O prazo de confirmação varia conforme a forma de pagamento.",
  },
  {
    question: "Existe garantia?",
    answer:
      "Sim. Você pode solicitar reembolso em até 7 dias corridos após a compra, conforme os termos aplicáveis.",
  },
  {
    question: "A assinatura é renovada automaticamente?",
    answer:
      "Não. É uma compra única que oferece 12 meses de acesso. Ao final desse período, você pode contratar uma renovação, caso queira continuar estudando.",
  },
];

export default function ExtensivoPage() {
  return (
    <main className={styles.page}>
      <SiteHeader
        ctaLabel="Quero o Extensivo"
        ctaHref={checkoutUrl}
      />
      <ViradaBanner />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.gridBg} />
        <div className={styles.heroGlowLeft} />
        <div className={styles.heroGlowRight} />

        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>EXTENSIVO WALDEMÁTICA IA · 12 MESES</span>

            <h1>
              A preparação mais completa para{" "}
              <span>construir sua Matemática do início ao fim.</span>
            </h1>

            <p className={styles.heroLead}>
              Uma trilha ampla e organizada para ENEM e vestibulares, com aulas,
              prática, avaliações, revisões, plano de estudos e Waldemática IA
              acompanhando a sua evolução ao longo da preparação.
            </p>

            <div className={styles.heroOffer}>
              <div>
                <span className={styles.heroOfferLabel}>SIMULAÇÃO DE PARCELAMENTO*</span>
                <strong>12× de R$ 46,71</strong>
                <small>R$ 459,00 à vista</small>
              </div>

              <span className={styles.heroOfferTag}>
                12 meses de acesso
              </span>
            </div>
            <p className={styles.offerDisclaimer}>
              * Parcelamento simulado com taxas para o comprador; o Mercado Pago confirma as condições finais.
            </p>

            <div className={styles.heroActions}>
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryButton}
              >
                Quero o Extensivo <span>→</span>
              </a>

              <a href="#como-funciona" className={styles.secondaryButton}>
                Ver como funciona
              </a>
            </div>

            <div className={styles.heroChecks}>
              <span>✓ Trilha completa de Matemática</span>
              <span>✓ Waldemática IA incluída</span>
              <span>✓ Revisões da 1ª e da 2ª fases</span>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <PlanOfferPanel planCode="extensivo" />
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className={styles.benefitsSection}>
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>UMA PREPARAÇÃO ORGANIZADA</span>
            <h2>
              Mais do que assistir aulas.{" "}
              <span>Você segue um caminho.</span>
            </h2>
            <p>
              O Extensivo foi pensado para evitar um dos maiores problemas de
              quem estuda sozinho: ter muito conteúdo disponível e pouca clareza
              sobre o que fazer depois.
            </p>
          </div>

          <div className={styles.benefitsGrid}>
            {benefits.map((benefit) => (
              <article key={benefit.title} className={styles.benefitCard}>
                <div className={styles.benefitIcon}>{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className={styles.audienceSection}>
        <div className={styles.container}>
          <div className={styles.twoColumns}>
            <div>
              <span className={styles.eyebrow}>PARA QUEM É O EXTENSIVO</span>

              <h2>
                Para quem quer parar de estudar no improviso.
              </h2>

              <p className={styles.sectionText}>
                O Extensivo é indicado para quem deseja uma preparação ampla,
                organizada e consistente em Matemática, sem depender de uma
                sequência aleatória de aulas e exercícios.
              </p>

              <div className={styles.audienceList}>
                {idealFor.map((item) => (
                  <div key={item}>
                    <span>✓</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.highlightPanel}>
              <span className={styles.panelLabel}>A DIFERENÇA</span>

              <h3>
                Conteúdo sozinho não organiza uma preparação.
              </h3>

              <p>
                No Extensivo, aulas, prática, avaliações e acompanhamento fazem
                parte de uma mesma jornada. A ideia é simples: você precisa
                entender o conteúdo, praticar e saber qual é o próximo passo.
              </p>

              <div className={styles.panelStat}>
                <strong>1</strong>
                <span>trilha estruturada para orientar sua preparação</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O QUE ESTÁ INCLUÍDO */}
      <section className={styles.includedSection}>
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>O QUE VOCÊ RECEBE</span>

            <h2>
              Tudo conectado em uma{" "}
              <span>preparação completa.</span>
            </h2>
          </div>

          <div className={styles.includedLayout}>
            <div className={styles.includedList}>
              {included.map((item, index) => (
                <div key={item} className={styles.includedItem}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <div className={styles.aiPanel}>
              <div className={styles.aiPanelHeader}>
                <Image
                  src="/logo-waldematica.png"
                  alt=""
                  width={42}
                  height={42}
                />

                <div>
                  <span>INCLUÍDA NO EXTENSIVO</span>
                  <strong>Waldemática IA</strong>
                </div>
              </div>

              <p>
                A plataforma acompanha sua preparação e reúne o Tutor IA,
                organização da trilha e progresso de estudos em um único
                ambiente.
              </p>

              <div className={styles.aiMiniCards}>
                <div>
                  <span>✦</span>
                  <strong>Tutor IA</strong>
                  <small>apoio durante os estudos</small>
                </div>

                <div>
                  <span>◎</span>
                  <strong>Trilha</strong>
                  <small>organização do caminho</small>
                </div>

                <div>
                  <span>↗</span>
                  <strong>Progresso</strong>
                  <small>acompanhe sua evolução</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* DEMONSTRAÇÃO REAL DA PLATAFORMA */}
      <section className={styles.platformInside} aria-labelledby="plataforma-extensivo-titulo">
        <div className={styles.container}>
          <div className={styles.insideIntro}>
            <div>
              <span className={styles.eyebrow}>VEJA ONDE VOCÊ VAI ESTUDAR</span>
              <h2 id="plataforma-extensivo-titulo">
                Conheça a plataforma que acompanha <span>cada etapa da sua preparação.</span>
              </h2>
              <p>
                Não é só assistir a vídeos: você encontra uma trilha organizada,
                uma biblioteca de materiais e a Lia, seu Tutor IA, no mesmo ambiente.
                As imagens abaixo mostram telas reais da Waldemática IA.
              </p>
              <div className={styles.insideHighlights}>
                <span>✓ Próximo passo e progresso</span>
                <span>✓ Biblioteca com resoluções</span>
                <span>✓ Tutor IA contextualizado</span>
              </div>
              <Link className={styles.insideLink} href="/#waldematica-ia">
                Explorar a plataforma por dentro <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className={styles.insideScreens}>
              <div className={styles.insideScreenPrimary}>
                <div className={styles.insideScreenTop}><span>Waldemática IA</span><b>BIBLIOTECA</b></div>
                <Image
                  src="/images/plataforma/biblioteca.webp"
                  alt="Captura real da Biblioteca de Conteúdos da Waldemática IA, com videoaulas, resoluções e coleções especiais."
                  width={1257}
                  height={1145}
                  sizes="(max-width: 720px) 90vw, 560px"
                  className={styles.insideScreenImage}
                />
              </div>
              <div className={styles.insideScreenSecondary}>
                <div className={styles.insideScreenTop}><span>Waldemática IA</span><b>TUTOR IA</b></div>
                <Image
                  src="/images/plataforma/tutor-ia.webp"
                  alt="Captura real do Tutor IA da Waldemática, com conversa e recursos de personalização."
                  width={1248}
                  height={1240}
                  sizes="(max-width: 720px) 50vw, 300px"
                  className={styles.insideScreenImage}
                />
              </div>
            </div>
          </div>
          <p className={styles.insideFootnote}>
            Telas ilustrativas do ambiente real. Os recursos e as coleções disponíveis variam conforme o plano contratado.
            O Extensivo inclui todas as coleções especiais previstas em sua oferta.
          </p>
        </div>
      </section>

      {/* CONTEÚDOS DO EXTENSIVO */}
      <section className={styles.topicsSection}>
        <div className={styles.topicsGlow} />

        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>O QUE VOCÊ VAI ESTUDAR</span>

            <h2>
              Uma base ampla de Matemática para{" "}
              <span>ENEM e vestibulares.</span>
            </h2>

            <p>
              Os conteúdos do Extensivo estão organizados por grandes áreas.
              Abra cada bloco para visualizar os assuntos trabalhados ao longo
              da preparação.
            </p>
          </div>

          <div className={styles.topicsGrid}>
            {courseTopics.map((area, index) => (
              <details
                key={area.title}
                className={`${styles.topicCard} ${
                  index === 0 ? styles.topicCardFeatured : ""
                }`}
              >
                <summary className={styles.topicSummary}>
                  <div className={styles.topicHeading}>
                    <div className={styles.topicIcon}>{area.icon}</div>

                    <div>
                      <span>{area.number}</span>
                      <h3>{area.title}</h3>
                    </div>
                  </div>

                  <div className={styles.topicMeta}>
                    <span>{area.topics.length} assuntos</span>
                    <b>+</b>
                  </div>
                </summary>

                <div className={styles.topicContent}>
                  <div className={styles.topicList}>
                    {area.topics.map((topic) => (
                      <div key={topic} className={styles.topicItem}>
                        <span>✓</span>
                        <p>{topic}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>

          <div className={styles.topicsFootnote}>
            <span>✦</span>
            <p>
              A organização da trilha orienta a sequência de estudos para que
              esses conteúdos não apareçam como uma lista solta de assuntos.
            </p>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className={styles.methodSection}>
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>COMO FUNCIONA</span>

            <h2>
              Um processo simples para{" "}
              <span>estudar com consistência.</span>
            </h2>
          </div>

          <div className={styles.stepsGrid}>
            {steps.map((step) => (
              <article key={step.number} className={styles.stepCard}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BÔNUS */}
      <section className={styles.bonusSection}>
        <div className={styles.container}>
          <div className={styles.bonusCard}>
            <div className={styles.bonusIcon}>+</div>

            <div>
              <span className={styles.bonusLabel}>BÔNUS DO EXTENSIVO</span>

              <h2>
                Revisões da 1ª e da 2ª fases incluídas no Extensivo.
              </h2>

              <p>
                Além de toda a grade de Matemática, você recebe as revisões para
                provas objetivas e ENEM e o Curso de Revisão da 2ª Fase,
                com questões dissertativas. Tudo incluído no acesso à Waldemática IA.
              </p>
            </div>

            <a
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.bonusButton}
            >
              Quero o Extensivo <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className={styles.testimonialsSection}>
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>RESULTADOS REAIS</span>

            <h2>
              Quem estudou,{" "}
              <span>recomenda.</span>
            </h2>

            <p>
              Alguns alunos que passaram pelo Waldemática e compartilharam
              suas experiências de preparação.
            </p>
          </div>

          <div className={styles.testimonialsGrid}>
            {testimonials.map((testimonial) => (
              <a
                key={testimonial.name}
                href={testimonial.image}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.testimonialCard}
              >
                <div className={styles.testimonialImageWrap}>
                  <Image
                    src={testimonial.image}
                    alt={`Depoimento de ${testimonial.name}`}
                    width={900}
                    height={1100}
                    className={styles.testimonialImage}
                  />

                  <div className={styles.testimonialImageShade} />

                  <div className={styles.testimonialBadge}>
                    <span>✓</span>
                    Depoimento real
                  </div>
                </div>

                <div className={styles.testimonialContent}>
                  <span className={styles.quoteMark}>“</span>

                  <div>
                    <strong>{testimonial.name}</strong>
                    <p>{testimonial.result}</p>
                  </div>

                  <span className={styles.testimonialAction}>
                    Ver depoimento completo <b>→</b>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* GARANTIA E COMPRA */}
      <section className={styles.purchaseSection}>
        <div className={styles.container}>
          <div className={styles.purchaseCard}>
            <div className={styles.purchaseTop}>
              <div>
                <span className={styles.eyebrow}>COMECE SUA PREPARAÇÃO</span>

                <h2>
                  Entre no Extensivo e comece a estudar com direção.
                </h2>

                <p>
                  Todos os assuntos da Matemática, Tutor IA, resoluções, simulados
                  e revisões para provas objetivas e dissertativas.
                </p>

                <div className={styles.purchasePrice}>
                  <span>SIMULAÇÃO DE PARCELAMENTO*</span>
                  <strong>12× de R$ 46,71</strong>
                  <small>R$ 459,00 à vista</small>
                  <small>* Parcelas com taxas repassadas ao comprador; confira as condições no Mercado Pago.</small>
                </div>
              </div>

              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.purchaseButton}
              >
                Quero o Extensivo <span>→</span>
              </a>
            </div>

            <div className={styles.purchaseFacts}>
              <div>
                <strong>7 dias</strong>
                <span>para solicitar reembolso</span>
              </div>

              <div>
                <strong>12 meses</strong>
                <span>de acesso após a confirmação</span>
              </div>

              <div>
                <strong>Compra segura</strong>
                <span>checkout pelo Mercado Pago</span>
              </div>

              <div>
                <strong>Compra única</strong>
                <span>sem renovação automática</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.faqSection}>
        <div className={styles.container}>
          <div className={styles.faqHeading}>
            <span className={styles.eyebrow}>DÚVIDAS FREQUENTES</span>
            <h2>Antes de começar.</h2>
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.faqItem}>
                <summary>
                  {faq.question}
                  <span>+</span>
                </summary>

                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={styles.finalCta}>
        <div className={styles.finalGlow} />

        <div className={styles.finalCtaInner}>
          <Image
            src="/logo-waldematica.png"
            alt="Waldemática"
            width={74}
            height={74}
          />

          <span className={styles.eyebrow}>EXTENSIVO WALDEMÁTICA</span>

          <h2>
            Uma preparação completa para evoluir com método e direção.
          </h2>

          <p>
            Estude por 12 meses com toda a Matemática, Tutor IA, listas resolvidas, simulados e revisões especiais.
          </p>

          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.finalButton}
          >
            Começar agora <span>→</span>
          </a>

          <Link href="/" className={styles.backHome}>
            ← Voltar para a página inicial
          </Link>
        </div>
      </section>
    </main>
  );
}
