import Link from "next/link";
import { portal } from "./portal-links";
import styles from "./commercial-v1.module.css";

const choices = [
  {
    label: "ENEM e vestibulares", description: "Prepare-se para 2027",
    href: "#preparacoes-principais", tone: "blue",
    icon: <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5.5q6 5 12 0V11m4-2v7" />,
  },
  {
    label: "PROFMAT / ENA", description: "Preparação para professores",
    href: "#preparacao-profmat", tone: "green",
    icon: <path d="M3 8q0-2 3-2h15M9 6c0 7-.5 11-3 13M16 6v10q0 4 4 2" />,
  },
  {
    label: "Enuncia", description: "Crie listas de exercícios",
    href: portal.enuncia, tone: "violet",
    icon: <path d="M19 7V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5M8 8h7m-7 4h4m-4 4h1m4 5 1-4 6-6 3 3-6 6-4 1Z" />,
  },
  {
    label: "Ferramentas", description: "Calculadoras e simuladores",
    href: portal.ferramentas, tone: "orange",
    icon: <><rect x="4" y="2" width="16" height="20" rx="3" /><path d="M8 6h8v3H8zM8 13h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1" /></>,
  },
  {
    label: "Jogos", description: "Desafios de lógica e estratégia",
    href: portal.jogos, tone: "pink",
    icon: <path d="M7 6h10q3 0 4 5l1 5q.4 3-2 3-1 0-4-4H8q-3 4-4 4-2.4 0-2-3l1-5q1-5 4-5ZM6 11h4m-2-2v4m7-1h.1M18 10h.1" />,
  },
  {
    label: "Cursos gratuitos", description: "Assista às primeiras aulas",
    href: "/cursos-gratis/", tone: "cyan",
    icon: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m10 9 5 3-5 3z" /></>,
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
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <svg className={styles.heroPlot} viewBox="0 0 1440 200" preserveAspectRatio="none"
        fill="none" aria-hidden="true">
        <path d="M0 45Q260 260 520 128T1040 128T1560 128" stroke="#39ceff" />
        <path d="M0 185Q240 48 520 128T1050 105T1510 65" stroke="#7095ff" />
        <path d="M520 0V200M0 128H1440" stroke="#82cdff" strokeDasharray="3 7" opacity=".4" />
        <circle cx="520" cy="128" r="11" stroke="#5cecff" opacity=".4" />
        <circle cx="520" cy="128" r="4" fill="#94f7ff" />
      </svg>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}><span className={styles.statusDot} /> WALDEMÁTICA 2027</span>
          <h1 id="home-hero-title">
            Uma nova experiência <span>de aprender e ensinar Matemática.</span>
          </h1>
          <p className={styles.heroDescription}>
            Prepare-se para o ENEM, os vestibulares e o PROFMAT com videoaulas, trilhas de estudo e Tutor IA.
            Crie listas personalizadas no Enuncia e explore ferramentas e jogos gratuitos.
          </p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryAction} href="#todos-os-cursos">
              Conheça os cursos <Arrow />
            </Link>
            <Link className={styles.secondaryAction} href="/cursos-gratis/">
              Comece gratuitamente
            </Link>
          </div>
          <div className={styles.trustRow}>
            <span><b aria-hidden="true">✓</b> Professor desde 2001</span>
            <span><b aria-hidden="true">✓</b> Listas personalizadas</span>
            <span><b aria-hidden="true">✓</b> Tutor IA</span>
          </div>
        </div>

        <aside className={styles.choicePanel} aria-labelledby="portal-heading">
          <div className={styles.choiceHeading}>
            <span>EXPLORE A WALDEMÁTICA</span>
            <h2 id="portal-heading">Por onde quer começar?</h2>
          </div>
          <div className={styles.choiceGrid}>
            {choices.map(({ label, description, href, tone, icon }) => {
              const external = href.startsWith("https://");
              return (
                <Link key={href} href={href} className={`${styles.choice} ${styles[tone]}`}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}>
                  <span className={styles.choiceTop} aria-hidden="true">
                    <svg className={styles.choiceIcon} viewBox="0 0 24 24" width="24" height="24"
                      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {icon}
                    </svg>
                    <Arrow diagonal={external} />
                  </span>
                  <span className={styles.choiceText}>
                    <strong>{label}</strong>
                    <small>{description}</small>
                  </span>
                </Link>
              );
            })}
          </div>
          <div className={styles.choiceBottom}>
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
