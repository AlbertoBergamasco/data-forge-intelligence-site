import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/#inicio", label: "Início" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#especialidades", label: "Especialidades" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Data Forge Intelligence - início">
        <Image src="/images/data-forge-symbol.webp" alt="" width={58} height={58} priority />
        <span className="brand-name">DATA FORGE <small>INTELLIGENCE</small></span>
      </Link>
      <nav aria-label="Navegação principal">
        {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
      </nav>
      <a className="header-contact" href="#contato">Vamos conversar <span>↗</span></a>
    </header>
  );
}
