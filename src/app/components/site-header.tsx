import Image from "next/image";
import Link from "next/link";
import styles from "./site-header.module.css";
import CourseMenu from "./course-menu";
import { portal } from "./portal-links";

type SiteHeaderProps = {
  ctaLabel: string;
  ctaHref: string;
  variant?: "blue" | "wine";
};

const destinations = [
  { label: "Enuncia", href: portal.enuncia },
  { label: "Ferramentas", href: portal.ferramentas },
  { label: "Jogos", href: portal.jogos },
  { label: "Blog", href: portal.blog },
  { label: "Waldemática IA", href: portal.ia },
];

function Navigation({ mode }: { mode: "desktop" | "mobile" }) {
  return (
    <>
      <CourseMenu mode={mode} />
      {destinations.map(({ label, href }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ))}
    </>
  );
}

function Actions({ ctaLabel, ctaHref, mobile = false }: SiteHeaderProps & { mobile?: boolean }) {
  const className = mobile ? styles.mobileProductCta : styles.productCta;
  return (
    <>
      <a
        href={portal.entrar}
        target="_blank"
        rel="noopener noreferrer"
        className={mobile ? styles.mobileLogin : styles.login}
        aria-label="Entrar na Conta Waldemática"
      >
        Entrar
      </a>
      {/^https?:\/\//.test(ctaHref) ? (
        <a href={ctaHref} target="_blank" rel="noopener noreferrer" className={className}>
          {ctaLabel}
        </a>
      ) : (
        <Link href={ctaHref} className={className}>
          {ctaLabel}
        </Link>
      )}
    </>
  );
}

export default function SiteHeader({
  ctaLabel,
  ctaHref,
  variant = "blue",
}: SiteHeaderProps) {
  return (
    <header className={`${styles.header} ${styles[variant]}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Waldemática - Início">
          <Image
            src="/logo-waldematica.png"
            alt="Waldemática"
            width={54}
            height={54}
            loading="eager"
            className={styles.logo}
          />
          <div className={styles.brandText}>
            <strong>Waldemática</strong>
            <span>Matemática Inteligente</span>
          </div>
        </Link>

        <nav className={styles.desktopNav} aria-label="Navegação principal">
          <div className={styles.navPill}>
            <Navigation mode="desktop" />
          </div>
        </nav>

        <div className={styles.actions}>
          <Actions ctaLabel={ctaLabel} ctaHref={ctaHref} />
          <details className={styles.mobileMenu}>
            <summary aria-label="Menu principal">
              <span className={styles.menuIcon} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </summary>
            <nav className={styles.mobilePanel} aria-label="Navegação principal">
              <Navigation mode="mobile" />
              <div className={styles.mobileDivider} />
              <Actions ctaLabel={ctaLabel} ctaHref={ctaHref} mobile />
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
