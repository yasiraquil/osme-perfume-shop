import { Link } from 'react-router-dom'
import './Footer.css'

const COLS = [
  { title: 'Shop',   links: [['All Fragrances','/shop'],['New Arrivals','/shop'],['Discovery Sets','/collections/discovery-set'],['Gift Cards','/gift-cards']] },
  { title: 'About',  links: [['The Atelier','/atelier'],['Our Perfumers','/atelier'],['Sustainability','/atelier'],['Journal','/journal']] },
  { title: 'Care',   links: [['How to Wear','/journal'],['Fragrance Families','/shop'],['The Refill Program','/atelier'],['FAQ','/faq']] },
  { title: 'Policies', links: [['Shipping & Returns','/shipping'],['Privacy','/privacy'],['Terms','/terms'],['Accessibility','/accessibility']] },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__wordmark">O&nbsp;S&nbsp;M&nbsp;É</span>
          <p className="footer__tagline">The art of scent, distilled.</p>
        </div>
        <nav className="footer__cols" aria-label="Footer navigation">
          {COLS.map(col => (
            <div key={col.title} className="footer__col">
              <h3 className="footer__col-title">{col.title}</h3>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}><Link to={href} className="footer__link">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="footer__bottom container">
        <p>© 2026 Osmé — Maison de Parfum. All rights reserved.</p>
      </div>
    </footer>
  )
}
