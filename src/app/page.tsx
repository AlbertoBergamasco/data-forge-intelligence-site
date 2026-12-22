import Image from "next/image";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const specialties = [
  { number: "01", title: "Engenharia de Dados", description: "Pipelines, integração, transformação e arquitetura de dados." },
  { number: "02", title: "Ciência de Dados", description: "Exploração, análise estatística e modelos orientados a dados." },
  { number: "03", title: "Business Intelligence", description: "Indicadores, dashboards e informação para decisões melhores." },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero page-container" id="inicio">
          <div className="hero-copy">
            <span className="eyebrow"><span className="status-dot" /> DATA · TECHNOLOGY · INTELLIGENCE</span>
            <h1>Transformando dados em <span>inteligência estratégica.</span></h1>
            <p className="hero-description">
              Engenharia, análise e tecnologia para transformar dados em soluções
              que geram conhecimento e apoiam decisões.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">Explorar projetos <span>↗</span></a>
              <a className="button button-secondary" href="#sobre">Conheça a Data Forge</a>
            </div>
            <div className="hero-footnote"><span className="hero-rule" /> PORTFÓLIO DE PROJETOS E SOLUÇÕES</div>
          </div>
          <div className="hero-art">
            <Image
              src="/images/data-forge-logo.webp"
              alt="Data Forge Intelligence — Inovação moldada pela inteligência"
              width={721}
              height={717}
              priority
              className="hero-logo"
            />
          </div>
        </section>

        <section className="specialties section-block" id="especialidades">
          <div className="page-container">
            <div className="section-heading">
              <span className="eyebrow">01 / ESPECIALIDADES</span>
              <h2>Tecnologia aplicada <span>a dados.</span></h2>
            </div>
            <div className="specialty-grid">
              {specialties.map((item) => (
                <article className="specialty-card" key={item.number}>
                  <span className="card-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="card-arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section-block page-container" id="projetos">
          <div className="section-heading section-heading-row">
            <div>
              <span className="eyebrow">02 / PORTFÓLIO</span>
              <h2>Projetos em <span>construção.</span></h2>
            </div>
            <p>Estudos de caso que demonstram processos, tecnologias e decisões por trás de cada solução.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </section>

        <section className="about section-block" id="sobre">
          <div className="page-container about-inner">
            <div>
              <span className="eyebrow">03 / SOBRE</span>
              <h2>Inovação moldada<br /><span>pela inteligência.</span></h2>
            </div>
            <p>
              A Data Forge Intelligence nasce da conexão entre dados, tecnologia e
              pensamento analítico. Este espaço reúne projetos práticos, experimentos
              e soluções desenvolvidas para explorar o potencial dos dados.
            </p>
          </div>
        </section>

        <section className="contact section-block page-container" id="contato">
          <span className="eyebrow">04 / CONTATO</span>
          <h2>Vamos transformar<br /><span>dados em possibilidades?</span></h2>
          <p>Entre em contato para conversar sobre projetos, tecnologia e colaboração.</p>
          <a className="button button-primary" href="https://github.com/" target="_blank" rel="noreferrer">Acompanhe os projetos <span>↗</span></a>
          <p className="contact-edit-note">Personalize o link do GitHub e adicione seu LinkedIn antes da publicação.</p>
        </section>
      </main>
      <footer className="site-footer page-container">
        <LinkText />
        <span>© {new Date().getFullYear()} Data Forge Intelligence</span>
        <span>Dados · Tecnologia · Inteligência</span>
      </footer>
    </>
  );
}

function LinkText() {
  return <span className="footer-brand">DATA FORGE <small>INTELLIGENCE</small></span>;
}
