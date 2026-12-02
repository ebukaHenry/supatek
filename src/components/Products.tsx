
import type { Product } from '../types'
import { products } from '../data/products'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card-top">
        <span className="product-category">
          {product.category}
        </span>

        <span className="product-number">
          {String(product.id).padStart(2, '0')}
        </span>
      </div>

      <div className="product-image">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
            />
          ) : (
            <span>
              {product.category === 'Polymer Materials'
                ? 'P'
                : product.category === 'Masterbatch'
                  ? 'M'
                  : 'N'}
            </span>
          )}
        </div>

      <h3>{product.name}</h3>

      <p>{product.description}</p>

      <a
        href="#contact"
        className="product-link"
      >
        Make an enquiry <span>↗</span>
      </a>
    </article>
  )
}

function Products() {
  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">WHAT WE SUPPLY</p>

          <h2>
            Our Product <span>Range.</span>
          </h2>
        </div>

        <p className="section-description">
          Explore our range of polymer raw materials,
          masterbatch colours and industrial nylon products.
        </p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  )
}

export default Products
