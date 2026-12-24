import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CampaignAgent, CampaignClock, CopyCoupon } from "./campaign-controls";
import { CAMPAIGN, discountCents, isCampaignActive, money, saleCents } from "./campaign";
import styles from "./campaign.module.css";

// A promoção é temporária: checar a validade no servidor em cada acesso.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Virada Waldemática 2027 — 20% no Extensivo",
  description: "Comece sua preparação em Matemática para ENEM e vestibulares: 12 meses de Extensivo com 20% de desconto até 31/12/2026.",
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  alternates: { canonical: "/extensivo" },
  openGraph: { title: "Virada Waldemática 2027 | Extensivo com 20% OFF", description: "12 meses de preparação em Matemática, com Waldemática IA. Oferta de fim de ano.", url: "/extensivo-2027", images: [{ url: "/images/assinaturas/extensivo.png", width: 1254, height: 1254, alt: "Extensivo Waldemática" }] },
};

const features = [
  { title: "Toda a Matemática", text: "62 módulos para construir sua base e avançar até os assuntos mais exigentes.", icon: "∑" },
  { title: "Estudo com direção", text: "Uma trilha organizada com etapas, checkpoints e avaliações de domínio.", icon: "↗" },
  { title: "Prática que faz sentido", text: "Videoaulas, materiais em PDF, listas e resoluções comentadas em vídeo.", icon: "✓" },
  { title: "Lia, seu Tutor IA", text: "Apoio personalizado para esclarecer dúvidas e acompanhar sua evolução.", icon: "✦" },
  { title: "Simulados e revisão ENEM", text: "Prepare-se para o estilo das provas com coleções de questões e revisões.", icon: "◎" },
  { title: "Revisão da 2ª fase", text: "Questões dissertativas e aprofundamento incluídos no Extensivo.", icon: "+" },
];

const faq = [
  ["Para quem é o Extensivo?", "Para quem deseja uma preparação ampla em Matemática para o ENEM e os vestibulares, seja para fortalecer a base ou aprofundar conhecimentos."],
  ["Como aproveito os 20% de desconto?", "Copie o cupom VIRADA2027, siga para o checkout do Extensivo, informe seu e-mail, cole o código no campo de cupom e clique em Aplicar. Confirme o valor antes de pagar."],
  ["O acesso dura quanto tempo?", "São 12 meses de acesso após a confirmação do pagamento. A compra é única, sem renovação automática."],
  ["Posso parcelar?", "As opções de parcelamento, taxas e valores finais são apresentados pelo Mercado Pago no checkout."],
  ["Quando recebo o acesso?", "Após a confirmação do pagamento, as instruções para acessar a plataforma são enviadas ao e-mail utilizado na compra."],
  ["Existe garantia?", "Você pode solicitar reembolso em até 7 dias corridos após a compra, conforme os termos aplicáveis."],
];

export default function Extensivo2027() {
  // A rota dinâmica precisa do horário atual do servidor para validar a oferta.
  // eslint-disable-next-line react-hooks/purity
  const serverNow = Date.now();
  if (!isCampaignActive(serverNow)) redirect("/extensivo");
  return <main className={styles.page}>
    <header className={styles.header}><div className={styles.headerInner}>
      <Link href="/" className={styles.brand} aria-label="Waldemática — página inicial"><Image src="/logo-waldematica.png" width={56} height={56} alt="" priority/><span>Waldemática<span>MATEMÁTICA & TECNOLOGIA</span></span></Link>
      <nav aria-label="Campanha"><a href="#beneficios">O que está incluído</a><a href="#duvidas">Dúvidas</a><a href="#oferta" className={styles.navCta}>Garantir desconto</a></nav>
    </div></header>
    <section className={styles.hero} aria-labelledby="titulo-virada">
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <div className={styles.campaignLabel}><span/> VIRADA WALDEMÁTICA 2027</div>
          <h1 id="titulo-virada">O próximo ano começa <em>com a sua decisão.</em></h1>
          <p className={styles.lead}>Faça de 2027 o seu ano de evolução em Matemática. Prepare-se para o ENEM e os vestibulares com uma trilha completa de estudos e a Waldemática IA ao seu lado.</p>
          <div className={styles.stats}><div><strong>12</strong><span>meses de acesso</span></div><div><strong>62</strong><span>módulos de Matemática</span></div><div><strong>IA</strong><span>tutor personalizado</span></div></div>
          <a className={styles.textLink} href="#beneficios">Descubra tudo o que você vai estudar <span aria-hidden="true">↓</span></a>
        </div>
        <aside id="oferta" className={styles.offer} aria-label="Oferta Extensivo 2027">
          <div className={styles.offerTop}><span>EXTENSIVO 2027</span><span className={styles.discount}>20% OFF</span></div>
          <h2>Um ano inteiro de preparação.</h2>
          <p className={styles.oldPrice}>De <s>{money(CAMPAIGN.originalCents)}</s> por</p>
          <p className={styles.price}>{money(saleCents)}</p>
          <p className={styles.savings}>à vista · economize {money(discountCents)}</p>
          <CopyCoupon/>
          <a href={CAMPAIGN.checkout} className={styles.primary}>Quero meu Extensivo 2027 <span aria-hidden="true">→</span></a>
          <p className={styles.payment}>Pagamento pelo Mercado Pago · condições de parcelamento no checkout.</p>
          <div className={styles.deadline}><p>Oferta até 31/12, às 23h59 (Brasília)</p><CampaignClock serverNow={serverNow}/></div>
        </aside>
      </div>
    </section>
    <section className={styles.content} id="beneficios">
      <div className={styles.sectionHead}><span>PREPARAÇÃO COMPLETA</span><h2>Não é só um curso.<br/>É um caminho para aprender.</h2><p>Da primeira aula à reta final, você tem conteúdo, prática e acompanhamento em um só lugar.</p></div>
      <div className={styles.features}>{features.map(feature => <article key={feature.title} className={styles.feature}><span className={styles.featureIcon} aria-hidden="true">{feature.icon}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
    </section>
    <section className={styles.platform}><div className={styles.platformInner}>
      <div className={styles.screenshot}><Image src="/images/plataforma/inicio.webp" alt="Tela inicial real da plataforma Waldemática IA, com acompanhamento de estudos" width={1248} height={1240} sizes="(max-width: 800px) 90vw, 520px"/></div>
      <div className={styles.platformCopy}><span>WALDEMÁTICA IA INCLUÍDA</span><h2>Saiba o que estudar.<br/>E como continuar.</h2><p>Acompanhe seu progresso na plataforma, siga sua trilha e tenha a Lia para orientar seus estudos sempre que precisar de ajuda.</p><ul><li>Trilha de estudos estruturada</li><li>Avaliações e revisão direcionada</li><li>Biblioteca de materiais e provas</li><li>Tutor IA de Matemática</li></ul><a href="#oferta" className={styles.primary}>Quero estudar com a Waldemática <span aria-hidden="true">→</span></a></div>
    </div></section>
    <section id="duvidas" className={styles.content}><div className={styles.sectionHead}><span>DÚVIDAS FREQUENTES</span><h2>Antes de começar</h2></div><div className={styles.faq}>{faq.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
    <section className={styles.lastCall}><h2>Comece 2027 com um plano.</h2><p>Aproveite os 20% de desconto e dê o próximo passo na sua preparação.</p><a href="#oferta" className={styles.primary}>Garantir minha oferta <span aria-hidden="true">→</span></a><p className={styles.terms}>Válido para o Extensivo até 31/12/2026 às 23h59, horário de Brasília. Cupom sujeito à validação no checkout.</p></section>
    <CampaignAgent/>
  </main>;
}
