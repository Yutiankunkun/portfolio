const links = [
  { href: '#research', label: 'Research' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

const Navbar = () => (
  <header className="nav">
    <div className="nav-inner">
      <a href="#top" className="nav-name">Tian Lan</a>
      <nav className="nav-links">
        {links.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
      </nav>
    </div>
  </header>
)

export default Navbar
