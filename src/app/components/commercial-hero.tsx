import Image from "next/image";
import Link from "next/link";
import { portal } from "./portal-links";
import styles from "./commercial-v1.module.css";
import premium from "./commercial-hero-premium.module.css";
import ViradaBanner from "./virada-banner";

const choices = [
  {
    label: "ENEM e vestibulares", description: "Prepare-se para 2027",
    href: "#preparacoes-principais",
    logo: "/images/home-premium/waldematica.webp",
  },
  {
    label: "PROFMAT / ENA", description: "Preparação para professores",
    href: "#preparacao-profmat",
    logo: "/images/home-premium/profmat.webp",
  },
  {
    label: "Enuncia", description: "Crie listas de exercícios",
    href: portal.enuncia,
    logo: "/images/home-premium/enuncia.webp",
  },
  {
    label: "Ferramentas", description: "Calculadoras e simuladores",
    href: portal.ferramentas,
    logo: "/images/home-premium/ferramentas.webp",
  },
  {
    label: "Jogos", description: "Desafios de lógica e estratégia",
    href: portal.jogos,
    logo: "/images/home-premium/jogos.webp",
  },
  {
    label: "Cursos gratuitos", description: "Assista às primeiras aulas",
    href: "/cursos-gratis/",
    logo: "/images/home-premium/cursos-gratuitos.webp",
  },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d={diagonal ? "M5 15 15 5M5 5h10v10" : "M3 10h14m-6-6 6 6-6 6"}
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CommercialHero() {
  return (
    <section className={`${styles.hero} ${premium.hero}`} aria-labelledby="home-hero-title">
      <svg className={`${styles.heroPlot} ${premium.heroPlot}`} viewBox="0 0 1440 200" preserveAspectRatio="none"
        fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="home-premium-wave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#64b5ed" stopOpacity=".16" />
            <stop offset="18%" stopColor="#f2fbff" stopOpacity=".9" />
            <stop offset="43%" stopColor="#4199dc" stopOpacity=".24" />
            <stop offset="72%" stopColor="#e5f6ff" stopOpacity=".76" />
            <stop offset="100%" stopColor="#73b7ef" stopOpacity=".22" />
          </linearGradient>
        </defs>
        <path d="M-80 48C210 -36 340 200 640 144S1080 12 1520 122"
          stroke="url(#home-premium-wave)" strokeWidth="8" opacity=".13" />
        <path d="M-80 48C210 -36 340 200 640 144S1080 12 1520 122"
          stroke="url(#home-premium-wave)" strokeWidth="1.5" />
        <path d="M-80 150C220 218 350 26 660 74S1100 236 1520 34"
          stroke="#65b4e7" strokeWidth="1" opacity=".32" />
      </svg>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={`${styles.eyebrow} ${premium.eyebrow}`}><span className={`${styles.statusDot} ${premium.statusDot}`} /> WALDEMÁTICA 2027</span>
          <h1 id="home-hero-title">
            Uma nova experiência <span>de aprender e ensinar Matemática.</span>
          </h1>
          <p className={styles.heroDescription}>
            Prepare-se para o ENEM, os vestibulares e o PROFMAT com videoaulas, trilhas de estudo e Tutor IA.
            Crie listas personalizadas no Enuncia e explore ferramentas e jogos gratuitos.
          </p>
          <div className={styles.heroActions}>
            <Link className={`${styles.primaryAction} ${premium.primaryAction}`} href="#todos-os-cursos">
              Conheça os cursos <Arrow />
            </Link>
            <Link className={`${styles.secondaryAction} ${premium.secondaryAction}`} href="/cursos-gratis/">
              Comece gratuitamente
            </Link>
          </div>
          <ViradaBanner variant="inline" />
          <div className={`${styles.trustRow} ${premium.trustRow}`}>
            <span><b aria-hidden="true">✓</b> Professor desde 2001</span>
            <span><b aria-hidden="true">✓</b> Listas personalizadas</span>
            <span><b aria-hidden="true">✓</b> Tutor IA</span>
          </div>
        </div>

        <aside className={`${styles.choicePanel} ${premium.choicePanel}`} aria-labelledby="portal-heading">
          <div className={`${styles.choiceHeading} ${premium.choiceHeading}`}>
            <span>EXPLORE A WALDEMÁTICA</span>
            <h2 id="portal-heading">Por onde quer começar?</h2>
          </div>
          <div className={styles.choiceGrid}>
            {choices.map(({ label, description, href, logo }) => {
              const external = href.startsWith("https://");
              return (
                <Link key={href} href={href} className={`${styles.choice} ${premium.choice}`}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}>
                  <span className={`${styles.choiceTop} ${premium.choiceTop}`} aria-hidden="true">
                    <Image className={premium.choiceLogo} src={logo} alt="" width={56} height={56}
                      sizes="(max-width: 600px) 40px, 48px" />
                    <Arrow diagonal={external} />
                  </span>
                  <span className={`${styles.choiceText} ${premium.choiceText}`}>
                    <strong>{label}</strong>
                    <small>{description}</small>
                  </span>
                </Link>
              );
            })}
          </div>
          <div className={`${styles.choiceBottom} ${premium.choiceBottom}`}>
            <Link href="#orientador-ia">
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="m10 3 2.5 7.5L20 13l-7.5 2.5L10 23l-2.5-7.5L0 13l7.5-2.5ZM19 0l1.3 3.7L24 5l-3.7 1.3L19 10l-1.3-3.7L14 5l3.7-1.3Z" />
              </svg>
              Escolher com IA
            </Link>
            <Link href="#comparar-planos">Comparar planos <Arrow /></Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
