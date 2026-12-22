import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./revisao-2a-fase.module.css";
import SiteHeader from "../components/site-header";

export const metadata: Metadata = {
  title: "Revisão 2ª Fase de Matemática para Fuvest, Unicamp e Unesp",
  description:
    "Prepare-se para a 2ª fase de Fuvest, Unicamp e Unesp com mais de 200 questões dissertativas e 9 listas resolvidas em vídeo. Conheça a revisão incluída no Extensivo.",
  alternates: {
    canonical: "/revisao-2a-fase",
  },
  openGraph: {
    images: [{ url: "/og/revisao-2a-fase", width: 1200, height: 630, alt: "Waldemática — revisao-2a-fase" }],
    type: "website",
    url: "/revisao-2a-fase",
    title: "Revisão 2ª Fase de Matemática para Fuvest, Unicamp e Unesp",
    description:
      "Treine a escrita matemática com mais de 200 questões dissertativas e 9 listas. A Revisão da 2ª Fase está incluída no Extensivo Waldemática IA.",
  },
  twitter: {
    images: ["/og/revisao-2a-fase"],
    card: "summary_large_image",
    title: "Revisão 2ª Fase de Matemática para Fuvest, Unicamp e Unesp",
    description:
      "Treine a escrita matemática com mais de 200 questões dissertativas e 9 listas. A Revisão da 2ª Fase está incluída no Extensivo Waldemática IA.",
  },
};

const extensivoUrl = "/extensivo";

const benefits = [
  {
    icon: "✎",
    title: "Escrita matemática",
    text: "Treine não apenas a resposta final, mas também clareza, organização e objetividade da resolução.",
  },
  {
    icon: "◎",
    title: "Mais de 200 questões",
    text: "Questões dissertativas de diferentes vestibulares, todas com resolução detalhada em vídeo.",
  },
  {
    icon: "✦",
    title: "Acompanhamento humano",
    text: "No curso avulso, as resoluções das 5 primeiras listas são analisadas no grupo VIP individual.",
  },
  {
    icon: "↗",
    title: "Progressão de dificuldade",
    text: "A preparação começa pela escrita e avança até listas específicas de Unesp, Unicamp e Fuvest.",
  },
];

const idealFor = [
  "Quem pretende prestar vestibulares com provas dissertativas e quer desenvolver uma escrita matemática mais clara.",
  "Quem quer aprender o que vale a pena escrever e o que pode ser omitido em uma resolução.",
  "Quem precisa treinar questões dissertativas de vestibulares de alto nível.",
  "Quem quer comparar a própria resolução com uma solução detalhada e bem organizada.",
];

const firstLists = [
  "5 primeiras listas com campo de resposta para treino de escrita.",
  "As listas são impressas e resolvidas pelo aluno em casa.",
  "O aluno envia fotos das resoluções no grupo VIP individual.",
  "Professor Wal e Monitor Ryan analisam clareza, organização e objetividade.",
];

const advancedLists = [
  {
    number: "06",
    title: "Lista Geral",
    detail:
      "43 questões dissertativas de diferentes vestibulares, incluindo Fuvest, Unicamp, Unifesp, Unesp, PUC e outras provas.",
  },
  {
    number: "07",
    title: "UNESP",
    detail:
      "Uma lista específica para aprofundar o treino com questões dissertativas da Unesp.",
  },
  {
    number: "08",
    title: "UNICAMP",
    detail:
      "Questões discursivas da Unicamp para trabalhar raciocínio, argumentação e apresentação.",
  },
  {
    number: "09",
    title: "FUVEST",
    detail:
      "A preparação fecha com a lista mais exigente, voltada à prova que representa o maior nível de dificuldade do curso.",
  },
];

const included = [
  "Mais de 200 questões dissertativas.",
  "Resoluções detalhadas em vídeo.",
  "9 listas organizadas em progressão de dificuldade.",
  "5 primeiras listas com acompanhamento da escrita no curso avulso.",
  "Grupo VIP individual com Professor Wal, Monitor Ryan e aluno, exclusivo do curso avulso.",
  "Questões de Fuvest, Unicamp, Unesp, Unifesp, PUC e outros vestibulares.",
];

const testimonials = [
  {
    name: "Paula Gabriela",
    result: "Direito — São Francisco / USP",
    image: "/depoimentos/revisao-2a-fase/paula-gabriela.jpg",
  },
  {
    name: "Daniel Arouca",
    result: "Administração — FEA / USP",
    image: "/depoimentos/revisao-2a-fase/daniel-arouca.jpg",
  },
];

const faqs = [
  {
    question: "A Revisão 2ª Fase está à venda agora?",
    answer:
      "As vendas do curso avulso estão pausadas. Você pode estudar as questões dissertativas pela Revisão da 2ª Fase incluída no Extensivo Waldemática IA.",
  },
  {
    question: "Quero começar agora. Qual é a alternativa?",
    answer:
      "O Extensivo Waldemática IA inclui a Revisão da 2ª Fase, junto com a preparação completa de Matemática, revisões da 1ª fase, simulados e Tutor IA.",
  },
  {
    question: "Qual é a diferença entre a Revisão avulsa e a incluída no Extensivo?",
    answer:
      "A Revisão avulsa é focada nas provas dissertativas e inclui acompanhamento humano da escrita nas 5 primeiras listas. No Extensivo, a revisão integra a preparação completa na plataforma Waldemática IA, sem os serviços adicionais exclusivos do curso avulso.",
  },
  {
    question: "Quantas questões existem na Revisão 2ª Fase?",
    answer:
      "São mais de 200 questões dissertativas, organizadas em 9 listas e acompanhadas por resoluções detalhadas em vídeo.",
  },
  {
    question: "Como funciona a correção das primeiras listas no curso avulso?",
    answer:
      "Nas 5 primeiras listas do curso avulso, o aluno imprime o material, resolve as questões e envia fotos das respostas no grupo VIP individual. Professor Wal e Monitor Ryan analisam clareza, organização e objetividade da escrita.",
  },
  {
    question: "Qual é a melhor forma de usar as resoluções em vídeo?",
    answer:
      "O ideal é resolver cada questão antes de assistir ao vídeo. Depois, compare sua solução com a resolução apresentada, observando raciocínio, organização e forma de escrever.",
  },
  {
    question: "E se eu perceber que preciso reforçar a teoria de algum assunto?",
    answer:
      "Identifique o conteúdo que está faltando, retome suas anotações e estude os fundamentos necessários antes de resolver novamente a questão e conferir a resolução em vídeo.",
  },
];

export default function RevisaoSegundaFasePage() {
  return (
    <main className={styles.page}>
      <SiteHeader
        variant="wine"
        ctaLabel="Conhecer o Extensivo"
        ctaHref={extensivoUrl}
      />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.gridBg} />
        <div className={styles.heroGlowLeft} />
        <div className={styles.heroGlowRight} />

        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>REVISÃO 2ª FASE</span>

            <h1>
              Aprenda a resolver — e a escrever —{" "}
              <span>do jeito que a banca espera.</span>
            </h1>

            <p className={styles.heroLead}>
              Mais de 200 questões dissertativas com resoluções detalhadas em vídeo e treino progressivo de escrita matemática. A venda do curso avulso está pausada, mas você já pode estudar a Revisão da 2ª Fase pelo Extensivo Waldemática IA.
            </p>

            <div className={styles.heroActions}>
              <Link
                href={extensivoUrl}
                className={styles.primaryButton}
              >
                Conhecer o Extensivo <span>→</span>
              </Link>

              <a href="#como-funciona" className={styles.secondaryButton}>
                Ver como funciona
              </a>
            </div>

            <div className={styles.heroChecks}>
              <span>✓ Mais de 200 questões</span>
              <span>✓ 9 listas em progressão</span>
              <span>✓ Unesp, Unicamp e Fuvest</span>
            </div>
          </div>

          <div className={styles.reviewOfferPanel} aria-label="O que está incluído na Revisão da 2ª Fase">
            <div className={styles.reviewOfferTop}>
              <span className={styles.reviewOfferKicker}>METODOLOGIA DA REVISÃO</span>
              <span className={styles.reviewOfferTag}>PROVAS DISSERTATIVAS</span>
            </div>
            <h2 className={styles.reviewOfferTitle}>Tudo o que a Revisão da 2ª Fase inclui</h2>
            <p className={styles.reviewOfferLead}>Treino de escrita e resolução comentada para apresentar soluções com clareza.</p>
            <div className={styles.reviewOfferGroup}>
              <h3>Questões e método</h3>
              <ul>
                <li>Mais de 200 questões dissertativas com resoluções em vídeo</li>
                <li>9 listas: conteúdos, treino geral, Unesp, Unicamp e Fuvest</li>
                <li>Progressão da técnica à escrita matemática</li>
              </ul>
            </div>
            <div className={styles.reviewOfferGroup}>
              <h3>Acompanhamento exclusivo do curso avulso</h3>
              <ul>
                <li>Envio de fotos das resoluções das listas 1 a 5</li>
                <li>Análise da escrita pelo Professor Wal e Monitor Ryan</li>
                <li>Grupo VIP individual para orientações e devolutivas</li>
              </ul>
            </div>
            <div className={styles.reviewOfferBottom}>
              <Link href={extensivoUrl} className={styles.reviewOfferAction}>
                Conhecer o Extensivo <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className={styles.reviewOfferDisclaimer}>A revisão integra o Extensivo na plataforma Waldemática IA. O grupo VIP e a análise individual das resoluções são exclusivos do curso avulso, cuja venda está pausada.</p>
          </div>
        </div>
      </section>

      {/* OFERTA */}
      <section className={styles.offerSection}>
        <div className={styles.container}>
          <div className={styles.offerCard}>
            <div className={styles.offerVisual}>
              <div className={styles.offerVisualGrid} />
              <div className={styles.offerVisualGlow} />

              <span className={styles.offerVisualBadge}>
                2ª FASE — PROVAS DISSERTATIVAS
              </span>

              <div className={styles.offerImageFrame}>
                <Image
                  src="/revisao-2a-fase/card-prova-dissertativa.png"
                  alt="Estudante resolvendo prova dissertativa de Matemática à mão, com folhas de resolução e ambiente sério de vestibular."
                  width={900}
                  height={1100}
                  className={styles.offerImage}
                />
              </div>

              <div
                className={`${styles.offerMiniCard} ${styles.offerMiniCardOne}`}
              >
                <span>ESCRITA</span>
                <strong>Clareza e justificativa</strong>
              </div>

              <div
                className={`${styles.offerMiniCard} ${styles.offerMiniCardTwo}`}
              >
                <span>CURSO AVULSO</span>
                <strong>Wal + Ryan + aluno</strong>
              </div>
            </div>

            <div className={styles.offerContent}>
              <span className={styles.offerLabel}>
                EXTENSIVO WALDEMÁTICA IA
              </span>

              <h2>
                Comece a preparação para a 2ª fase pelo Extensivo.
              </h2>

              <p className={styles.offerDescription}>
                O Extensivo inclui a Revisão da 2ª Fase dentro da preparação completa de Matemática. Desenvolva a escrita matemática ao longo dos estudos, sem depender da proximidade das provas.
              </p>

              <div className={styles.offerAdvantages}>
                <span>
                  <i>✓</i> Revisão da 2ª Fase incluída
                </span>
                <span>
                  <i>✓</i> Resoluções detalhadas em vídeo
                </span>
                <span>
                  <i>✓</i> Trilha completa de Matemática
                </span>
                <span>
                  <i>✓</i> Revisões para provas objetivas
                </span>
                <span>
                  <i>✓</i> Simulados
                </span>
                <span>
                  <i>✓</i> Tutor IA
                </span>
              </div>

              <Link href={extensivoUrl} className={styles.offerButton}>
                Conhecer o Extensivo <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className={styles.benefitsSection}>
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>2ª FASE NA PRÁTICA</span>

            <h2>
              Não basta chegar à resposta.{" "}
              <span>Você precisa saber apresentar a solução.</span>
            </h2>

            <p>
              A preparação trabalha raciocínio, organização e escrita para que
              sua resolução seja compreensível, objetiva e adequada ao nível de
              uma prova dissertativa.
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

      {/* COMO FUNCIONA */}
      <section id="como-funciona" className={styles.flowSection}>
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>COMO FUNCIONA</span>

            <h2>
              Resolva primeiro.{" "}
              <span>Assista depois e compare.</span>
            </h2>

            <p>
              O objetivo é fazer você pensar e escrever antes de ver a solução.
              Depois, a resolução em vídeo vira uma ferramenta de comparação e
              aperfeiçoamento.
            </p>
          </div>

          <div className={styles.flowGrid}>
            <article className={styles.examCard}>
              <div className={styles.examCardTop}>
                <span className={styles.examNumber}>01</span>
                <span className={styles.examTag}>VOCÊ RESOLVE</span>
              </div>

              <h3>Faça a questão antes de assistir.</h3>

              <p>
                Leia, organize o raciocínio e escreva sua solução como se
                estivesse no dia da prova.
              </p>
            </article>

            <article className={styles.examCard}>
              <div className={styles.examCardTop}>
                <span className={styles.examNumber}>02</span>
                <span className={styles.examTag}>VOCÊ COMPARA</span>
              </div>

              <h3>Depois veja a resolução detalhada.</h3>

              <p>
                Compare estratégias, observe o que foi escrito e identifique
                como deixar sua própria resposta mais clara e eficiente.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* GRUPO VIP */}
      <section className={styles.strategySection}>
        <div className={styles.container}>
          <div className={styles.vipCard}>
            <div className={styles.vipIcon}>✎</div>

            <div>
              <span className={styles.strategyLabel}>CURSO AVULSO — 5 PRIMEIRAS LISTAS</span>

              <h2>
                Sua escrita é analisada e lapidada no grupo VIP individual.
              </h2>

              <p>
                No curso avulso, você imprime as listas, resolve à mão e envia fotos das
                respostas. Professor Wal e Monitor Ryan comentam sua escrita,
                organização e objetividade para você evoluir antes das listas
                mais difíceis.
              </p>
            </div>

            <div className={styles.vipPeople}>
              <span>Professor Wal</span>
              <span>Monitor Ryan</span>
              <span>Aluno</span>
            </div>
          </div>
        </div>
      </section>

      {/* PRIMEIRAS LISTAS */}
      <section className={styles.audienceSection}>
        <div className={styles.container}>
          <div className={styles.twoColumns}>
            <div>
              <span className={styles.eyebrow}>TREINO DE ESCRITA</span>

              <h2>
                As 5 primeiras listas preparam você para escrever melhor.
              </h2>

              <p className={styles.sectionText}>
                Elas começam com questões mais acessíveis — ainda em bom nível —
                para que o foco inicial esteja na qualidade da resolução e da
                comunicação matemática. O acompanhamento individual descrito abaixo é exclusivo do curso avulso.
              </p>

              <div className={styles.audienceList}>
                {firstLists.map((item) => (
                  <div key={item}>
                    <span>✓</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.highlightPanel}>
              <span className={styles.panelLabel}>OBJETIVO</span>

              <h3>
                Chegar às listas avançadas já sabendo construir uma boa resposta.
              </h3>

              <p>
                Quando você termina essa primeira etapa, a ideia é que sua
                escrita esteja mais madura para enfrentar questões mais longas,
                complexas e exigentes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LISTAS AVANÇADAS */}
      <section className={styles.listsSection}>
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>DA 6ª À 9ª LISTA</span>

            <h2>
              A dificuldade aumenta até chegar à{" "}
              <span>Fuvest.</span>
            </h2>

            <p>
              Depois do treino de escrita, a preparação avança para um volume
              maior de questões e provas específicas.
            </p>
          </div>

          <div className={styles.advancedGrid}>
            {advancedLists.map((item) => (
              <article key={item.number} className={styles.advancedCard}>
                <div className={styles.advancedTop}>
                  <span>{item.number}</span>
                  <strong>{item.title}</strong>
                </div>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* O QUE VOCÊ RECEBE */}
      <section className={styles.includedSection}>
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>ESTRUTURA DO CURSO AVULSO</span>

            <h2>
              Uma preparação completa para{" "}
              <span>questões dissertativas.</span>
            </h2>
          </div>

          <div className={styles.includedGrid}>
            {included.map((item, index) => (
              <div key={item} className={styles.includedItem}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARA QUEM É */}
      <section className={styles.audienceSection}>
        <div className={styles.container}>
          <div className={styles.twoColumns}>
            <div>
              <span className={styles.eyebrow}>PARA QUEM É</span>

              <h2>
                Para quem precisa transformar raciocínio em uma boa resolução.
              </h2>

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
              <span className={styles.panelLabel}>MAIS DE 200 QUESTÕES</span>

              <h3>
                Treino suficiente para você enxergar padrões e amadurecer sua escrita.
              </h3>

              <p>
                As questões vêm de diferentes vestibulares e são acompanhadas
                por vídeos detalhados, com observações e dicas do que vale a
                pena revisar em cada assunto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REFORCO CONCEITUAL — SEM VENDA CRUZADA */}
      <section className={styles.padawanSection}>
        <div className={styles.container}>
          <div className={styles.padawanCard}>
            <div>
              <span className={styles.eyebrow}>DICA PARA APROVEITAR MELHOR AS LISTAS</span>
              <h2>Antes de assistir à resolução, tente escrever a sua.</h2>
              <p>
                Se encontrar uma lacuna teórica, retome o conceito nas suas anotações,
                resolva a questão e depois compare sua escrita com a solução comentada.
                Esse treino ajuda a desenvolver clareza, autonomia e justificativas precisas.
              </p>
            </div>
            <a href="#como-funciona" className={styles.secondaryPurchaseButton}>
              Conhecer o método <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS ESPECÍFICOS */}
      <section className={styles.testimonialsSection}>
        <div className={styles.container}>
          <div className={styles.centerHeading}>
            <span className={styles.eyebrow}>EXPERIÊNCIAS DA 2ª FASE</span>

            <h2>
              Quem já passou por essa preparação{" "}
              <span>conta como foi.</span>
            </h2>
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
                  <strong>{testimonial.name}</strong>
                  <p>{testimonial.result}</p>

                  <span className={styles.testimonialAction}>
                    Ver depoimento completo <b>→</b>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* COMPRA */}
      <section className={styles.purchaseSection}>
        <div className={styles.container}>
          <div className={styles.purchaseCard}>
            <div className={styles.purchaseTop}>
              <div>
                <span className={styles.eyebrow}>EXTENSIVO WALDEMÁTICA IA</span>

                <h2>
                  Desenvolva sua preparação desde o início com o Extensivo.
                </h2>

                <p>
                  Estude toda a Matemática e pratique questões dissertativas com a revisão incluída na plataforma Waldemática IA.
                </p>
              </div>

              <Link
                href={extensivoUrl}
                className={styles.purchaseButton}
              >
                Conhecer o Extensivo <span>→</span>
              </Link>
            </div>

            <div className={styles.purchaseFacts}>
              <div>
                <strong>12 meses</strong>
                <span>de acesso ao Extensivo</span>
              </div>

              <div>
                <strong>Revisão 2ª Fase</strong>
                <span>incluída na preparação</span>
              </div>

              <div>
                <strong>Trilha completa</strong>
                <span>de Matemática</span>
              </div>

              <div>
                <strong>Tutor IA</strong>
                <span>apoio durante os estudos</span>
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

          <span className={styles.eyebrow}>REVISÃO 2ª FASE</span>

          <h2>
            Pense bem. Resolva melhor. Escreva com clareza.
          </h2>

          <p>
            A preparação para provas dissertativas começa muito antes da prova. Conheça o Extensivo Waldemática IA e estude com a Revisão da 2ª Fase incluída.
          </p>

          <Link href={extensivoUrl} className={styles.finalButton}>
            Conhecer o Extensivo <span>→</span>
          </Link>

          <Link href="/" className={styles.backHome}>
            ← Voltar para a página inicial
          </Link>
        </div>
      </section>
    </main>
  );
}
