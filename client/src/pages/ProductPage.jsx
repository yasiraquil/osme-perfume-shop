import { useState, useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import StarRating from '../components/StarRating'
import ShareModal from '../components/ShareModal'
import ProductCard from '../components/ProductCard'
import './ProductPage.css'

const API = '/api'
const get = url => fetch(url).then(r => r.json())

/* ─── Gallery ───────────────────────────────────────────────────── */
function Gallery({ images = [], name }) {
  const [active, setActive] = useState(0)
  return (
    <div className="gallery">
      <div className="gallery__thumbs">
        {images.map((src, i) => (
          <button
            key={i}
            className={`gallery__thumb${i === active ? ' gallery__thumb--active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`${name} image ${i + 1} of ${images.length}`}
          >
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <div className="gallery__main">
        <img
          key={active}
          src={images[active]}
          alt={`${name} — image ${active + 1} of ${images.length}`}
          className="gallery__main-img"
        />
      </div>
    </div>
  )
}

/* ─── Accordion ─────────────────────────────────────────────────── */
function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const bodyRef = useRef(null)
  const id = `acc-${title.replace(/\s+/g, '-').toLowerCase()}`

  return (
    <div className="accordion">
      <button
        className="accordion__trigger"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(o => !o)}
      >
        <h3 className="accordion__title">{title}</h3>
        <span className={`accordion__chevron${open ? ' accordion__chevron--open' : ''}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m6 9 6 6 6-6"/></svg>
        </span>
      </button>
      <div
        id={id}
        ref={bodyRef}
        className={`accordion__body${open ? ' accordion__body--open' : ''}`}
        style={open ? { maxHeight: bodyRef.current?.scrollHeight ?? 1000 } : { maxHeight: 0 }}
      >
        <div className="accordion__content">{children}</div>
      </div>
    </div>
  )
}

/* ─── Composition diagram ───────────────────────────────────────── */
function CompositionDiagram({ notes }) {
  if (!notes) return null
  const layers = [
    { label: 'Top', sub: 'First impression', notes: notes.top },
    { label: 'Heart', sub: 'The soul', notes: notes.heart },
    { label: 'Base', sub: 'The foundation', notes: notes.base },
  ]
  return (
    <section className="composition" aria-labelledby="comp-title">
      <div className="container">
        <p className="eyebrow composition__eyebrow">THE COMPOSITION</p>
        <h2 id="comp-title" className="composition__title">Three movements</h2>
        <div className="composition__circles">
          {layers.map((l, i) => (
            <div key={l.label} className="comp-circle">
              <div className="comp-circle__ring">
                <span className="comp-circle__label">{l.label}</span>
                <span className="comp-circle__sub">{l.sub}</span>
              </div>
              <ul className="comp-circle__notes">
                {l.notes?.map(n => <li key={n}>{n}</li>)}
              </ul>
              {i < 2 && <div className="comp-circle__line" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Reviews ───────────────────────────────────────────────────── */
function Reviews({ slug }) {
  const [reviews,    setReviews]    = useState([])
  const [total,      setTotal]      = useState(0)
  const [page,       setPage]       = useState(1)
  const [loading,    setLoading]    = useState(true)
  const [showForm,   setShowForm]   = useState(false)
  const [formState,  setFormState]  = useState('idle')
  const [form,       setForm]       = useState({ rating: 0, title: '', body: '', authorName: '', authorEmail: '', size: '' })
  const [errors,     setErrors]     = useState({})
  const [formMsg,    setFormMsg]    = useState('')

  const LIMIT = 3

  const fetchReviews = async (p = 1, append = false) => {
    setLoading(true)
    try {
      const data = await get(`${API}/products/${slug}/reviews?page=${p}&limit=${LIMIT}`)
      setReviews(prev => append ? [...prev, ...data.reviews] : data.reviews)
      setTotal(data.total)
      setPage(p)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchReviews(1) }, [slug])

  const validate = () => {
    const e = {}
    if (!form.authorName.trim()) e.authorName = 'Please add your name.'
    if (!form.authorEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.authorEmail)) e.authorEmail = 'That doesn\'t look like an email — try again?'
    if (!form.rating) e.rating = 'Tap a star to set your rating.'
    if (!form.title.trim()) e.title = 'Please add a title.'
    if (form.body.length < 20) e.body = 'Tell us a little more — at least 20 characters.'
    return e
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    setFormState('loading')
    try {
      const res = await fetch(`${API}/products/${slug}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setFormState('success')
        setFormMsg('Thank you — your review is pending approval.')
        setShowForm(false)
      } else {
        const d = await res.json()
        setFormState('error')
        setFormMsg(d.message)
      }
    } catch {
      setFormState('error')
      setFormMsg('We couldn\'t reach our atelier. Try again.')
    }
  }

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : 0

  /* distribution bars */
  const dist = [5,4,3,2,1].map(n => ({
    n,
    count: reviews.length ? reviews.filter(r => r.rating === n).length : 0,
  }))

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews__layout">

          {/* Summary */}
          <div className="reviews__summary">
            <p className="reviews__score">{avgRating}</p>
            <StarRating rating={Math.round(avgRating)} size={20} />
            <p className="reviews__count">{total} reviews</p>
            <div className="reviews__dist" aria-label="Rating distribution">
              {dist.map(d => (
                <div key={d.n} className="reviews__dist-row">
                  <span>{d.n}★</span>
                  <div className="reviews__dist-track">
                    <div className="reviews__dist-fill" style={{ width: total ? `${(d.count/total)*100}%` : '0%' }} />
                  </div>
                  <span>{d.count}</span>
                </div>
              ))}
            </div>
            <button className="btn btn--primary reviews__write-btn" onClick={() => setShowForm(o => !o)}>
              {showForm ? 'CANCEL' : 'WRITE A REVIEW'}
            </button>
            {formState === 'success' && <p className="reviews__form-success">{formMsg}</p>}
          </div>

          {/* Cards */}
          <div className="reviews__cards">
            <h2 id="reviews-title" className="reviews__heading">What wearers say</h2>

            {loading && reviews.length === 0 && <p className="reviews__empty">Loading reviews…</p>}
            {!loading && reviews.length === 0 && (
              <p className="reviews__empty">Be the first to write about this fragrance. A few sentences is enough.</p>
            )}

            {reviews.map(r => (
              <article key={r._id} className="review-card">
                <header className="review-card__header">
                  <StarRating rating={r.rating} size={14} />
                  {r.verified && <span className="review-card__badge">Verified</span>}
                  <time className="review-card__date eyebrow">
                    {new Date(r.createdAt).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' })}
                  </time>
                </header>
                <h3 className="review-card__title">{r.title}</h3>
                <p className="review-card__body">{r.body}</p>
                <p className="review-card__author">— {r.authorName}{r.size ? `, ${r.size}` : ''}</p>
              </article>
            ))}

            {total > reviews.length && (
              <button
                className="reviews__load-more"
                onClick={() => fetchReviews(page + 1, true)}
                disabled={loading}
              >
                LOAD {Math.min(LIMIT, total - reviews.length)} MORE REVIEWS
              </button>
            )}
          </div>
        </div>

        {/* Write a review form */}
        {showForm && (
          <form className="review-form" onSubmit={handleSubmit} noValidate aria-label="Write a review">
            <h3 className="review-form__title">Share your experience</h3>
            <div className="review-form__row">
              <div className="form-field">
                <label htmlFor="rf-name">Name *</label>
                <input id="rf-name" type="text" value={form.authorName} onChange={e => setForm(f=>({...f, authorName: e.target.value}))} aria-describedby={errors.authorName ? 'err-name' : undefined} />
                {errors.authorName && <p id="err-name" className="form-error" role="alert">{errors.authorName}</p>}
              </div>
              <div className="form-field">
                <label htmlFor="rf-email">Email * <span>(not published)</span></label>
                <input id="rf-email" type="email" value={form.authorEmail} onChange={e => setForm(f=>({...f, authorEmail: e.target.value}))} aria-describedby={errors.authorEmail ? 'err-email' : undefined} />
                {errors.authorEmail && <p id="err-email" className="form-error" role="alert">{errors.authorEmail}</p>}
              </div>
            </div>
            <div className="form-field">
              <label>Rating *</label>
              <StarRating rating={form.rating} size={24} interactive onChange={n => setForm(f=>({...f, rating: n}))} />
              {errors.rating && <p className="form-error" role="alert">{errors.rating}</p>}
            </div>
            <div className="form-field">
              <label htmlFor="rf-title">Title *</label>
              <input id="rf-title" type="text" value={form.title} onChange={e => setForm(f=>({...f, title: e.target.value}))} aria-describedby={errors.title ? 'err-title' : undefined} />
              {errors.title && <p id="err-title" className="form-error" role="alert">{errors.title}</p>}
            </div>
            <div className="form-field">
              <label htmlFor="rf-body">Review *</label>
              <textarea id="rf-body" rows={5} value={form.body} onChange={e => setForm(f=>({...f, body: e.target.value}))} aria-describedby={errors.body ? 'err-body' : undefined} />
              {errors.body && <p id="err-body" className="form-error" role="alert">{errors.body}</p>}
            </div>
            <button type="submit" className="btn btn--primary" disabled={formState === 'loading'}>
              {formState === 'loading' ? 'SUBMITTING…' : 'SUBMIT'}
            </button>
            {formState === 'error' && <p className="form-error" role="alert">{formMsg}</p>}
          </form>
        )}
      </div>
    </section>
  )
}

/* ─── Main ProductPage ──────────────────────────────────────────── */
export default function ProductPage() {
  const { slug } = useParams()
  const [product,  setProduct]  = useState(null)
  const [related,  setRelated]  = useState([])
  const [size,     setSize]     = useState('')
  const [qty,      setQty]      = useState(1)
  const [share,    setShare]    = useState(false)
  const [loading,  setLoading]  = useState(true)
  const [added,    setAdded]    = useState(false)
  const heroCTARef = useRef(null)
  const [stickyVisible, setStickyVisible] = useState(false)

  useEffect(() => {
    setLoading(true)
    Promise.all([
      get(`${API}/products/${slug}`),
      get(`${API}/products/${slug}/related`),
    ]).then(([prod, rel]) => {
      setProduct(prod)
      setRelated(rel)
      setSize(prod.sizes?.[1] ?? prod.sizes?.[0] ?? '')
      setLoading(false)
    }).catch(() => setLoading(false))
    window.scrollTo(0, 0)
  }, [slug])

  /* Sticky add-to-bag (mobile) */
  useEffect(() => {
    const hero = heroCTARef.current
    if (!hero) return
    const obs = new IntersectionObserver(([e]) => setStickyVisible(!e.isIntersecting), { threshold: 0 })
    obs.observe(hero)
    return () => obs.disconnect()
  }, [product])

  const handleAddToBag = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) return (
    <div className="product-page product-page--loading">
      <div className="container"><p className="eyebrow">Loading…</p></div>
    </div>
  )
  if (!product) return (
    <div className="product-page product-page--loading">
      <div className="container"><p>Product not found.</p></div>
    </div>
  )

  const price = product.priceBySize?.[size] ?? 0

  return (
    <div className="product-page">

      {/* Breadcrumb */}
      <div className="breadcrumb container">
        <Link to="/">Home</Link>
        <span aria-hidden="true">›</span>
        <Link to="/shop">Shop</Link>
        <span aria-hidden="true">›</span>
        <span>{product.name}</span>
      </div>

      {/* Hero — two-column */}
      <section className="product-hero container" aria-label="Product details">
        <Gallery images={product.gallery} name={product.name} />

        <div className="product-details">
          <p className="eyebrow product-details__eyebrow">{product.eyebrow}</p>
          <h1 className="product-details__name">{product.name}</h1>
          <p className="product-details__attribution">
            Eau de Parfum · Composed by {product.composer} · {product.year}
          </p>
          <div className="product-details__rating">
            <StarRating rating={Math.round(product.rating)} size={16} />
            <a href="#reviews" className="product-details__rating-link">
              {product.rating?.toFixed(1)} ({product.reviewCount} reviews)
            </a>
          </div>

          <p className="product-details__price">${price}</p>
          <p className="product-details__desc">{product.shortDesc}</p>

          {/* Size selector */}
          <div className="size-selector">
            <p className="size-selector__label eyebrow">Size</p>
            <div className="size-selector__pills">
              {product.sizes?.map(s => (
                <button
                  key={s}
                  className={`size-pill${s === size ? ' size-pill--active' : ''}`}
                  onClick={() => setSize(s)}
                  aria-pressed={s === size}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Qty stepper */}
          <div className="qty-stepper">
            <button
              className="qty-stepper__btn"
              aria-label="Decrease quantity"
              onClick={() => setQty(q => Math.max(1, q - 1))}
              disabled={qty <= 1}
            >−</button>
            <span className="qty-stepper__value" aria-live="polite" aria-label={`Quantity: ${qty}`}>{qty}</span>
            <button
              className="qty-stepper__btn"
              aria-label="Increase quantity"
              onClick={() => setQty(q => Math.min(10, q + 1))}
              disabled={qty >= 10}
            >+</button>
          </div>

          {/* CTAs */}
          <div className="product-details__ctas" ref={heroCTARef}>
            <button className="btn btn--primary product-details__add" onClick={handleAddToBag}>
              {added ? '✓ ADDED TO BAG' : `ADD TO BAG — $${price}`}
            </button>
            <div className="product-details__secondary-ctas">
              <button className="btn btn--ghost">♡ SAVE TO WISHLIST</button>
              <button className="btn btn--ghost" onClick={() => setShare(true)} aria-label="Share this product">
                ↗ SHARE
              </button>
            </div>
          </div>

          {/* Delivery strip */}
          <div className="delivery-strip">
            <p className="eyebrow">Complimentary samples with every order</p>
            <p className="eyebrow">Free shipping over $150 · 30-day returns</p>
          </div>
        </div>
      </section>

      {/* Expandable sections */}
      <div className="accordions container">
        <Accordion title="Description" defaultOpen>
          <p>{product.longDescription}</p>
        </Accordion>
        <Accordion title="How to wear">
          <p>{product.howToWear}</p>
        </Accordion>
        <Accordion title="Ingredients">
          <p className="ingredients">{product.ingredients?.join(', ')}</p>
        </Accordion>
        <Accordion title="Sustainability & refill">
          <p>{product.sustainability}</p>
        </Accordion>
        <Accordion title="Shipping & returns">
          <p>{product.shipping}</p>
        </Accordion>
      </div>

      {/* Composition diagram */}
      <CompositionDiagram notes={product.notes} />

      {/* Reviews */}
      <div id="reviews">
        <Reviews slug={slug} />
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="related" aria-labelledby="related-title">
          <div className="container">
            <p className="eyebrow related__eyebrow">YOU MAY ALSO LOVE</p>
            <h2 id="related-title" className="related__title">Kindred compositions</h2>
            <div className="related__grid">
              {related.map(p => <ProductCard key={p._id ?? p.slug} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Share modal */}
      {share && <ShareModal product={product} onClose={() => setShare(false)} />}

      {/* Sticky add-to-bag — mobile */}
      {stickyVisible && (
        <div className="sticky-bag" aria-label="Quick add to bag">
          <div className="sticky-bag__info">
            <span className="sticky-bag__name">{product.name}</span>
            <span className="sticky-bag__meta">{size} · ${price}</span>
          </div>
          <button className="btn btn--primary sticky-bag__btn" onClick={handleAddToBag}>
            ADD TO BAG
          </button>
        </div>
      )}
    </div>
  )
}
