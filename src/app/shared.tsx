'use client';

import { useState, useRef } from 'react';

// ─── TYPES ───────────────────────────────────────────────
export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  oldPrice?: string;
  badge?: string;
  image: string;
  images: string[];
  colors: { name: string; hex: string }[];
  description: string;
  isNew?: boolean;
}

// ─── SHARED NAV + FOOTER ─────────────────────────────────
export function Nav({ cartCount }: { cartCount: number }) {
  return (
    <nav>
      <div className="nav-container">
        <a href="/" className="logo">MP &amp; Filhos</a>
        <ul className="nav-links">
          <li><a href="/">Novidades</a></li>
          <li><a href="/mulher">Mulher</a></li>
          <li><a href="/homem">Homem</a></li>
          <li><a href="/calcado">Calçado</a></li>
          <li><a href="/acessorios">Acessórios</a></li>
        </ul>
        <div className="nav-icons">
          <button className="icon-btn">🔍</button>
          <button className="icon-btn">👤</button>
          <button className="icon-btn">
            🛒
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>MT &amp; Filhos</h3>
          <p>Moda que celebra a sua individualidade. Estilo, qualidade e tendência em cada peça.</p>
          <div className="social-icons">
            <div className="social-icon">📘</div>
            <div className="social-icon">📷</div>
            <div className="social-icon">🐦</div>
          </div>
        </div>
        <div className="footer-section">
          <h3>Comprar</h3>
          <ul>
            <li><a href="/novidades">Novidades</a></li>
            <li><a href="/mulher">Moda Feminina</a></li>
            <li><a href="/homem">Moda Masculina</a></li>
            <li><a href="/calcado">Calçado</a></li>
            <li><a href="/acessorios">Acessórios</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Ajuda</h3>
          <ul>
            <li><a href="#">Envios e Devoluções</a></li>
            <li><a href="#">Guia de Tamanhos</a></li>
            <li><a href="#">Formas de Pagamento</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Contactos</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Newsletter</h3>
          <p>Receba as últimas novidades e ofertas exclusivas.</p>
          <input type="email" placeholder="O seu email" className="newsletter-input" />
          <button className="newsletter-btn">Subscrever</button>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 MT &amp; Filhos - Todos os direitos reservados</p>
      </div>
    </footer>
  );
}

// ─── PAGE HERO BANNER ─────────────────────────────────────
export function PageHero({
  tag, title, description, image, accent, bg,
}: {
  tag: string; title: string; description: string;
  image: string; accent: string; bg: string;
}) {
  return (
    <section className="page-hero" style={{ background: bg }}>
      <div className="page-hero-inner">
        <div className="page-hero-text">
          <span className="page-hero-tag" style={{ color: accent, borderColor: accent }}>{tag}</span>
          <h1 className="page-hero-title">{title}</h1>
          <p className="page-hero-desc">{description}</p>
        </div>
        <div className="page-hero-img-wrap">
          <img src={image} alt={title} />
        </div>
      </div>
    </section>
  );
}

// ─── PRODUCT MODAL ────────────────────────────────────────
export function ProductModal({ product, onClose, onAddToCart }: {
  product: Product; onClose: () => void; onAddToCart: () => void;
}) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [activeImage, setActiveImage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [added, setAdded] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current || !zoom) return;
    const rect = imgRef.current.getBoundingClientRect();
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleAdd = () => {
    onAddToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-body">
          <div className="modal-images">
            <div
              ref={imgRef}
              className={`modal-main-img ${zoom ? 'zoomed' : ''}`}
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={product.images[activeImage]}
                alt={product.name}
                style={zoom ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`, transform: 'scale(2.2)' } : {}}
              />
              <span className="zoom-hint">{zoom ? '🔍 Ampliado' : '🔍 Passe o rato para ampliar'}</span>
            </div>
            <div className="modal-thumbs">
              {product.images.map((img, i) => (
                <div key={i} className={`modal-thumb ${i === activeImage ? 'active' : ''}`} onClick={() => setActiveImage(i)}>
                  <img src={img} alt={`${product.name} ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>
          <div className="modal-info">
            {product.badge && <span className="modal-badge">{product.badge}</span>}
            <p className="modal-category">{product.category}</p>
            <h2 className="modal-name">{product.name}</h2>
            <div className="modal-price">
              <span className="modal-price-current">{product.price}</span>
              {product.oldPrice && <span className="modal-price-old">{product.oldPrice}</span>}
            </div>
            <p className="modal-description">{product.description}</p>
            <div className="modal-colors">
              <p className="modal-colors-label">Cor: <strong>{selectedColor.name}</strong></p>
              <div className="color-swatches">
                {product.colors.map(color => (
                  <button
                    key={color.name}
                    className={`color-swatch ${selectedColor.name === color.name ? 'active' : ''}`}
                    style={{ background: color.hex }}
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
            <button className={`modal-cart-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
              {added ? '✓ Adicionado ao Carrinho' : 'Adicionar ao Carrinho'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCT GRID ─────────────────────────────────────────
export function ProductGrid({ products }: { products: Product[] }) {
  const [cartCount, setCartCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    setCartCount(c => c + 1);
    btn.textContent = '✓ Adicionado';
    btn.style.background = 'linear-gradient(135deg,#4caf50,#66bb6a)';
    setTimeout(() => {
      btn.textContent = 'Adicionar ao Carrinho';
      btn.style.background = '';
    }, 2000);
  };

  return (
    <>
      <div className="product-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              {product.badge && <span className="product-badge">{product.badge}</span>}
              <div className="product-color-preview">
                {product.colors.map(c => (
                  <span key={c.name} className="color-dot-preview" style={{ background: c.hex }} title={c.name} />
                ))}
              </div>
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-category">{product.category}</p>
              <div className="product-price">
                <span className="price-current">{product.price}</span>
                {product.oldPrice && <span className="price-old">{product.oldPrice}</span>}
              </div>
              <div className="product-actions">
                <button className="view-more-btn" onClick={() => setSelectedProduct(product)}>Ver Mais</button>
                <button className="add-cart-btn" onClick={handleAddToCart}>Adicionar ao Carrinho</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={() => setCartCount(c => c + 1)}
        />
      )}
    </>
  );
}
