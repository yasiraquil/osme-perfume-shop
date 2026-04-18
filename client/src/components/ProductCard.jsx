import { Link } from 'react-router-dom'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { slug, name, eyebrow, shortDesc, priceBySize, sizes, gallery } = product
  const price   = priceBySize?.[sizes?.[1]] ?? priceBySize?.[sizes?.[0]] ?? 0
  const size    = sizes?.[1] ?? sizes?.[0] ?? ''
  const imgMain = gallery?.[0]
  const imgHover= gallery?.[1] ?? gallery?.[0]

  return (
    <Link to={`/products/${slug}`} className="product-card" aria-label={`${name} — $${price}`}>
      <figure className="product-card__figure">
        <img src={imgMain}  alt={`${name} fragrance`} className="product-card__img product-card__img--main"  loading="lazy" />
        <img src={imgHover} alt=""                     className="product-card__img product-card__img--hover" aria-hidden="true" loading="lazy" />
        <div className="product-card__pill" aria-hidden="true">ADD TO BAG</div>
      </figure>
      <figcaption className="product-card__caption">
        <span className="eyebrow product-card__eyebrow">{eyebrow}</span>
        <h3 className="product-card__name">{name}</h3>
        <p className="product-card__desc">{shortDesc}</p>
        <p className="product-card__price">${price} · {size}</p>
      </figcaption>
    </Link>
  )
}
