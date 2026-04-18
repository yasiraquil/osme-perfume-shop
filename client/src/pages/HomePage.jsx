import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import './HomePage.css'

/* ─── API helpers ─── */
const API = '/api'
const get = url => fetch(url).then(r => r.json())

/* ─── Promise strip items ─── */
const PROMISES = [
  'Small batch · 72 orders',
  'Clean & cruelty-free',
  'Refillable flacons',
  'Carbon-neutral shipping',
]

export default function HomePage() {
  const [hero,     setHero]     = useState(null)
  const [products, setProducts] = useState([])
  const [families, setFamilies] = useState([])
  const [journal,  setJournal]  = useState([])
  const [email,    setEmail]    = useState('')
  const [subState, setSubState] = useState('idle') // idle | loading | success | error
  const [subMsg,   setSubMsg]   = useState('')

  const heroRef = useRef(null)

  useEffect(() => {
    get(`${API}/hero-banner`).then(setHero).catch(() => {})
    get(`${API}/products?limit=4`).then(setProducts).catch(() => {})
    get(`${API}/families`).then(setFamilies).catch(() => {})
    get(`${API}/journal?limit=3`).then(setJournal).catch(() => {})
  }, [])

  /* Parallax on hero */
  useEffect(() => {
    const el = heroRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onScroll = () => {
      const y = Math.min(window.scrollY * 0.2, 40)
      el.style.transform = `translateY(${y}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [hero])

  const handleSubscribe = async e => {
    e.preventDefault()
    if (!email) { setSubMsg('Please enter your email.'); setSubState('error'); return }
    setSubState('loading')
    try {
      const res = await fetch(`${API}/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.ok) {
        setSubState('success')
        setSubMsg('Thank you — watch your inbox.')
      } else {
        const d = await res.json()
        setSubState('error')
        setSubMsg(d.message ?? 'Something went wrong. Try again.')
      }
    } catch {
      setSubState('error')
      setSubMsg('We couldn\'t reach our atelier. Check your connection and try again.')
    }
  }

  return (
    <div className="home">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero" aria-label="Hero banner">
        <div className="hero__bg" ref={heroRef}>
          {hero?.imageUrl && (
            <img src={hero.imageUrl} alt="" className="hero__img" aria-hidden="true" />
          )}
          <div className="hero__overlay" />
        </div>
        <div className="hero__content container">
          {hero?.eyebrow && <p className="eyebrow hero__eyebrow">{hero.eyebrow}</p>}
          <h1 className="hero__title">
            {hero?.title ? hero.title.split('\n').map((l, i) => <span key={i}>{l}<br /></span>) : 'Scent, composed\nwith intention.'}
          </h1>
          {hero?.body && <p className="hero__body">{hero.body}</p>}
          <div className="hero__ctas">
            <Link to={hero?.primaryCta?.href ?? '/shop'} className="btn btn--primary">
              {hero?.primaryCta?.label ?? 'EXPLORE THE EDIT →'}
            </Link>
            <Link to={hero?.secondaryCta?.href ?? '/collections'} className="btn btn--ghost">
              {hero?.secondaryCta?.label ?? 'DISCOVERY SET'}
            </Link>
          </div>
        </div>
      </section>

      {/* ── Promise strip ─────────────────────────────────────── */}
      <section className="promise" aria-label="Brand promises">
        <div className="promise__inner container">
          {PROMISES.map(p => (
            <p key={p} className="eyebrow promise__item">{p}</p>
          ))}
        </div>
      </section>

      {/* ── Featured collection ───────────────────────────────── */}
      <section className="collection" aria-labelledby="collection-title">
        <div className="container">
          <p className="eyebrow collection__eyebrow">THE AUTUMN EDIT</p>
          <h2 id="collection-title" className="collection__title">Four fragrances, one season</h2>
          {products.length > 0 ? (
            <div className="collection__grid">
              {products.map(p => <ProductCard key={p._id ?? p.slug} product={p} />)}
            </div>
          ) : (
            <p className="collection__empty">Your bag is quiet, for now. Every order includes two complimentary samples — start a discovery.</p>
          )}
          <div className="collection__cta">
            <Link to="/shop" className="btn btn--ghost">VIEW ALL FRAGRANCES</Link>
          </div>
        </div>
      </section>

      {/* ── Story block ───────────────────────────────────────── */}
      <section className="story" aria-label="Brand story">
        <div className="story__inner container">
          <div className="story__image">
            <img
              src="https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=700&q=80"
              alt="Copper distillation alembics in our Grasse atelier"
              loading="lazy"
            />
          </div>
          <div className="story__copy">
            <p className="eyebrow">THE OSMÉ STORY</p>
            <h2 className="story__title">Composed by nose,<br />not by algorithm.</h2>
            <p className="story__body">
              Every Osmé fragrance starts as an idea — a memory, a material, a conversation
              about place. From there it moves into the lab, through dozens of iterations, and
              into the alembic. Nothing is rushed. Nothing is optimised for a brief.
            </p>
            <Link to="/atelier" className="story__link">DISCOVER THE ATELIER →</Link>
          </div>
        </div>
      </section>

      {/* ── Scent family navigator ────────────────────────────── */}
      <section className="families" aria-labelledby="families-title">
        <div className="container">
          <h2 id="families-title" className="families__title">Shop by scent family</h2>
          <div className="families__grid">
            {families.map(f => (
              <Link key={f.slug} to={`/shop?family=${f.slug}`} className="family-tile" aria-label={`Shop ${f.name} fragrances`}>
                <div className="family-tile__img-wrap">
                  <img src={f.imageUrl} alt="" aria-hidden="true" className="family-tile__img" loading="lazy" />
                  <div className="family-tile__overlay" />
                </div>
                <span className="family-tile__label">{f.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journal ───────────────────────────────────────────── */}
      {journal.length > 0 && (
        <section className="journal" aria-labelledby="journal-title">
          <div className="container">
            <div className="journal__header">
              <h2 id="journal-title" className="journal__heading">Stories from the atelier</h2>
              <Link to="/journal" className="journal__all">ALL STORIES →</Link>
            </div>
            <div className="journal__grid">
              {journal.map(post => (
                <article key={post.slug} className="journal-card">
                  <div className="journal-card__img-wrap">
                    <img src={post.imageUrl} alt="" className="journal-card__img" loading="lazy" />
                  </div>
                  <div className="journal-card__body">
                    <p className="eyebrow journal-card__eyebrow">{post.eyebrow}</p>
                    <h3 className="journal-card__title">{post.title}</h3>
                    <p className="journal-card__excerpt">{post.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Newsletter ────────────────────────────────────────── */}
      <section className="newsletter" aria-labelledby="newsletter-title">
        <div className="newsletter__inner container">
          <p className="eyebrow">STAY CLOSE</p>
          <h2 id="newsletter-title" className="newsletter__title">New fragrances, private previews.</h2>
          {subState === 'success' ? (
            <p className="newsletter__success">{subMsg}</p>
          ) : (
            <form className="newsletter__form" onSubmit={handleSubscribe} noValidate>
              <div className="newsletter__field">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className={`newsletter__input${subState === 'error' ? ' newsletter__input--error' : ''}`}
                  aria-label="Email address"
                  aria-describedby={subState === 'error' ? 'newsletter-error' : undefined}
                />
                <button type="submit" className="btn btn--primary newsletter__btn" disabled={subState === 'loading'}>
                  {subState === 'loading' ? '...' : 'SUBSCRIBE'}
                </button>
              </div>
              {subState === 'error' && (
                <p id="newsletter-error" className="newsletter__error" role="alert">{subMsg}</p>
              )}
            </form>
          )}
        </div>
      </section>

    </div>
  )
}
