'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

// --- TYPES ---
interface Product {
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
}

// --- DATA ---
const bannerSlides = [
  {
    id: 1,
    tag: 'Nova Coleção · Verão 2026',
    title: 'Vista o Verão\ncom Estilo',
    description: 'Descubra peças exclusivas que combinam leveza, cor e sofisticação. Moda que celebra a sua individualidade.',
    cta: 'Explorar Coleção',
    ctaHref: '#produtos',
    accent: '#7c4dbb',
    bg: 'linear-gradient(135deg, #f8f4ff 0%, #ede6ff 100%)',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop',
  },
  {
    id: 2,
    tag: 'Promoção · Até -40%',
    title: 'Sale de\nFim de Época',
    description: 'As melhores peças da temporada com descontos incríveis. Aproveite enquanto há stock disponível.',
    cta: 'Ver Promoções',
    ctaHref: '#produtos',
    accent: '#c0392b',
    bg: 'linear-gradient(135deg, #fff4f4 0%, #ffe0e0 100%)',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1000&fit=crop',
  },
  {
    id: 3,
    tag: 'Destaque · Feminino',
    title: 'Elegância\nAtemporal',
    description: 'Looks femininos que atravessam tendências. Do casual ao formal, sempre com a sua marca pessoal.',
    cta: 'Ver Feminino',
    ctaHref: '#mulher',
    accent: '#c0784a',
    bg: 'linear-gradient(135deg, #fff8f0 0%, #fdecd8 100%)',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop',
  },
  {
    id: 4,
    tag: 'Destaque · Masculino',
    title: 'Estilo Moderno\npara Homem',
    description: 'Peças cuidadosamente selecionadas para o homem contemporâneo. Qualidade e design em cada detalhe.',
    cta: 'Ver Masculino',
    ctaHref: '#homem',
    accent: '#1b4a6b',
    bg: 'linear-gradient(135deg, #f0f6ff 0%, #dceeff 100%)',
    image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&h=1000&fit=crop',
  },
];

const products: Product[] = [
  {
    id: 1,
    name: 'Blazer Estruturado',
    category: 'Moda Feminina',
    price: 'KZ 89,90',
    oldPrice: 'KZ 129,90',
    badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4462?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=900&fit=crop',
    ],
    colors: [
      { name: 'Preto', hex: '#1a1a1a' },
      { name: 'Bege', hex: '#d4b896' },
      { name: 'Azul Navy', hex: '#1b2a4a' },
    ],
    description: 'Blazer estruturado com corte refinado, ideal para ocasiões formais e casuais. Tecido premium com caimento impecável.',
  },
  {
    id: 2,
    name: 'Vestido Floral',
    category: 'Moda Feminina',
    price: 'KZ 69,90',
    oldPrice: 'KZ 99,90',
    badge: '-30%',
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?w=800&h=900&fit=crop',
    ],
    colors: [
      { name: 'Rosa', hex: '#e8a0b0' },
      { name: 'Branco', hex: '#f5f0eb' },
      { name: 'Lilás', hex: '#b09cc8' },
    ],
    description: 'Vestido floral com tecido leve e fluido, perfeito para os dias quentes. Estampa exclusiva da coleção verão.',
  },
  {
    id: 3,
    name: 'Ténis Classic',
    category: 'Calçado',
    price: 'KZ 79,90',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjRJC0p32UH1Om8RdrpmwBgNg47A7U01b3og&s',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjRJC0p32UH1Om8RdrpmwBgNg47A7U01b3og&s',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=900&fit=crop',
    ],
    colors: [
      { name: 'Branco', hex: '#f5f5f5' },
      { name: 'Preto', hex: '#1a1a1a' },
      { name: 'Cinza', hex: '#8a8a8a' },
    ],
    description: 'Ténis clássico de couro sintético com sola confortável. Design atemporal que combina com qualquer look.',
  },
  {
    id: 4,
    name: 'Camisa Linho',
    category: 'Moda Masculina',
    price: 'KZ 54,90',
    badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=800&h=900&fit=crop',
    ],
    colors: [
      { name: 'Branco', hex: '#f5f0eb' },
      { name: 'Azul Claro', hex: '#a8c4d4' },
      { name: 'Verde Sage', hex: '#8aab8a' },
    ],
    description: 'Camisa de linho respirável, ideal para o verão. Corte relaxado com detalhes artesanais que transmitem sofisticação.',
  },
  {
    id: 5,
    name: 'Botas Chelsea',
    category: 'Calçado',
    price: 'KZ 119,90',
    oldPrice: 'KZ 159,90',
    badge: '-25%',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&h=900&fit=crop',
    ],
    colors: [
      { name: 'Castanho', hex: '#6b3f2a' },
      { name: 'Preto', hex: '#1a1a1a' },
      { name: 'Camel', hex: '#c19a6b' },
    ],
    description: 'Botas Chelsea em couro genuíno com elásticos laterais. Sola robusta para máximo conforto e durabilidade.',
  },
  {
    id: 6,
    name: 'Jeans Slim Fit',
    category: 'Moda Feminina',
    price: 'KZ 64,90',
    image: 'https://www.spacelook.com.br/cdn/shop/files/1661146477a4c5aa3523cffd2d357408b1413f2950_800x.jpg?v=1723725052',
    images: [
      'https://www.spacelook.com.br/cdn/shop/files/1661146477a4c5aa3523cffd2d357408b1413f2950_800x.jpg?v=1723725052',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=800&h=900&fit=crop',
    ],
    colors: [
      { name: 'Azul Escuro', hex: '#1a2a4a' },
      { name: 'Azul Médio', hex: '#4a6fa5' },
      { name: 'Preto', hex: '#1a1a1a' },
    ],
    description: 'Jeans slim fit de alta qualidade com elastano para máximo conforto. Corte moderno e versátil para o dia a dia.',
  },
  {
    id: 7,
    name: 'Fato Safari',
    category: 'Moda Masculina',
    price: 'KZ 4.000,90',
    image: 'https://s.alicdn.com/@sc04/kf/H284151e0ec9c40f998bf63fa99d10d14m/Men-s-Suit-2-Pieces-African-Clothing-Workwear-Style-Simple-Suit-for-Men-Slim-Fit-Suit-Stand-Collar-Safari.jpg',
    images: [
      'https://s.alicdn.com/@sc04/kf/H284151e0ec9c40f998bf63fa99d10d14m/Men-s-Suit-2-Pieces-African-Clothing-Workwear-Style-Simple-Suit-for-Men-Slim-Fit-Suit-Stand-Collar-Safari.jpg',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=900&fit=crop',
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&h=900&fit=crop',
    ],
    colors: [
      { name: 'Khaki', hex: '#c3a882' },
      { name: 'Branco', hex: '#f5f0eb' },
      { name: 'Verde Militar', hex: '#4a5e3a' },
    ],
    description: 'Fato safari de dois peças em tecido premium africano. Gola mao e corte slim que transmite elegância e modernidade.',
  },
];

// --- BANNER CAROUSEL ---
function BannerCarousel() {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
    setAnimKey(k => k + 1);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % bannerSlides.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + bannerSlides.length) % bannerSlides.length);
  }, [current, goTo]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 5000);
  }, [next]);

  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [next]);

  const slide = bannerSlides[current];

  return (
    <section
      className="banner-carousel"
      style={{ background: slide.bg, transition: 'background 0.6s ease' }}
    >
      <div className="banner-inner" key={animKey}>
        {/* LEFT: Text */}
        <div className="banner-text">
          <span className="banner-tag" style={{ color: slide.accent, borderColor: slide.accent }}>
            {slide.tag}
          </span>
          <h1 className="banner-title" style={{ '--accent': slide.accent } as React.CSSProperties}>
            {slide.title.split('\n').map((line, i) => (
              <span key={i}>{line}<br /></span>
            ))}
          </h1>
          <p className="banner-desc">{slide.description}</p>
          <a
            href={slide.ctaHref}
            className="banner-cta"
            style={{ background: slide.accent }}
          >
            {slide.cta}
            <span className="banner-cta-arrow">→</span>
          </a>

          {/* Slide counter + dots */}
          <div className="banner-controls">
            <button
              className="banner-arrow"
              onClick={() => { prev(); resetTimer(); }}
              style={{ borderColor: slide.accent, color: slide.accent }}
              aria-label="Anterior"
            >
              ‹
            </button>
            <div className="banner-dots">
              {bannerSlides.map((_, i) => (
                <button
                  key={i}
                  className={`banner-dot ${i === current ? 'active' : ''}`}
                  style={i === current ? { background: slide.accent } : {}}
                  onClick={() => { goTo(i); resetTimer(); }}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              className="banner-arrow"
              onClick={() => { next(); resetTimer(); }}
              style={{ borderColor: slide.accent, color: slide.accent }}
              aria-label="Próximo"
            >
              ›
            </button>
            <span className="banner-counter" style={{ color: slide.accent }}>
              {String(current + 1).padStart(2, '0')} / {String(bannerSlides.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* RIGHT: Image */}
        <div className="banner-image-wrap">
          <div className="banner-image-frame" style={{ '--accent': slide.accent } as React.CSSProperties}>
            <img src={slide.image} alt={slide.title} />
          </div>
          {/* Decorative floating tag */}
          <div className="banner-float-tag" style={{ background: slide.accent }}>
            <span>✦</span> Nova temporada
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="banner-progress">
        <div
          className="banner-progress-bar"
          key={`${animKey}-progress`}
          style={{ background: slide.accent }}
        />
      </div>
    </section>
  );
}

// --- PRODUCT MODAL ---
function ProductModal({ product, onClose, onAddToCart }: {
  product: Product;
  onClose: () => void;
  onAddToCart: () => void;
}) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [activeImage, setActiveImage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [added, setAdded] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  // Reset state when product changes
  useEffect(() => {
    setSelectedColor(product.colors[0]);
    setActiveImage(0);
    setZoom(false);
    setAdded(false);
  }, [product]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current || !zoom) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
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
          {/* Images */}
          <div className="modal-images">
            {/* Main image with zoom */}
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
                style={zoom ? {
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  transform: 'scale(2.2)',
                } : {}}
              />
              <span className="zoom-hint">{zoom ? '🔍 Ampliado' : '🔍 Passe o rato para ampliar'}</span>
            </div>

            {/* Thumbnails */}
            <div className="modal-thumbs">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className={`modal-thumb ${i === activeImage ? 'active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="modal-info">
            {product.badge && <span className="modal-badge">{product.badge}</span>}
            <p className="modal-category">{product.category}</p>
            <h2 className="modal-name">{product.name}</h2>

            <div className="modal-price">
              <span className="modal-price-current">{product.price}</span>
              {product.oldPrice && (
                <span className="modal-price-old">{product.oldPrice}</span>
              )}
            </div>

            <p className="modal-description">{product.description}</p>

            {/* Color picker */}
            <div className="modal-colors">
              <p className="modal-colors-label">
                Cor: <strong>{selectedColor.name}</strong>
              </p>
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

            <button
              className={`modal-cart-btn ${added ? 'added' : ''}`}
              onClick={handleAdd}
            >
              {added ? '✓ Adicionado ao Carrinho' : 'Adicionar ao Carrinho'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- MAIN PAGE ---
export default function Home() {
  const [cartCount, setCartCount] = useState(3);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    setCartCount(prev => prev + 1);
    button.textContent = '✓ Adicionado';
    button.style.background = 'linear-gradient(135deg, #4caf50, #66bb6a)';
    setTimeout(() => {
      button.textContent = 'Adicionar ao Carrinho';
      button.style.background = 'linear-gradient(135deg, var(--violet-primary), var(--violet-medium))';
    }, 2000);
  };

  const handleModalAdd = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <>
      {/* Navigation */}
      <nav>
        <div className="nav-container">
          <div className="logo">MP & Filhos</div>
          <ul className="nav-links">
            <li><a href="#">Novidades</a></li>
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

      {/* Hero Banner Carousel */}
      <BannerCarousel />

      {/* Categories */}
      <section className="categories" id="categorias">
        <h2 className="section-title">Compre por Categoria</h2>
        <div className="category-grid">
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=600&fit=crop" alt="Moda Feminina" />
            <div className="category-name">Feminino</div>
          </div>
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&h=600&fit=crop" alt="Moda Masculina" />
            <div className="category-name">Masculino</div>
          </div>
          <div className="category-card">
            <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=600&fit=crop" alt="Calçado" />
            <div className="category-name">Calçado</div>
          </div>
          <div className="category-card">
            <img src="https://relogiosbenyar.com.br/cdn/shop/products/HTB1SsmMOZfpK1RjSZFOq6y6nFXak.jpg?v=1671653205" alt="Acessórios" />
            <div className="category-name">Acessórios</div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products" id="produtos">
        <div className="products-container">
          <h2 className="section-title">Produtos em Destaque</h2>
          <div className="product-grid">
            {products.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  {/* Color dots preview */}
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
                    <button
                      className="view-more-btn"
                      onClick={() => setSelectedProduct(product)}
                    >
                      Ver Mais
                    </button>
                    <button className="add-cart-btn" onClick={handleAddToCart}>
                      Adicionar ao Carrinho
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h3>MT & Filhos</h3>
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
              <li><a href="#">Novidades</a></li>
              <li><a href="#">Moda Feminina</a></li>
              <li><a href="#">Moda Masculina</a></li>
              <li><a href="#">Calçado</a></li>
              <li><a href="#">Acessórios</a></li>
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
            <input
              type="email"
              placeholder="O seu email"
              className="newsletter-input"
            />
            <button className="newsletter-btn">Subscrever</button>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 MT & Filhos - Todos os direitos reservados</p>
        </div>
      </footer>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleModalAdd}
        />
      )}
    </>
  );
}
