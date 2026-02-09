'use client';

import { useState } from 'react';

export default function Home() {
  const [cartCount, setCartCount] = useState(3);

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

  return (
    <>
      {/* Navigation */}
      <nav>
        <div className="nav-container">
          <div className="logo">MT & Filhos</div>
          <ul className="nav-links">
            <li><a href="#novidades">Novidades</a></li>
            <li><a href="#mulher">Mulher</a></li>
            <li><a href="#homem">Homem</a></li>
            <li><a href="#calcado">Calçado</a></li>
            <li><a href="#sale">Acessórios</a></li>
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

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Nova Coleção<br />Verão</h1>
            <p>Descubra as tendências da estação com peças exclusivas que combinam estilo, conforto e sofisticação. Moda que celebra a sua individualidade.</p>
            <a href="#produtos" className="cta-btn">Explorar Coleção</a>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=900&fit=crop" alt="Fashion Model" />
          </div>
        </div>
      </section>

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
            {/* Product 1 */}
            <div className="product-card">
              <div className="product-image">
                <img src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop" alt="Blazer Elegante" />
                <span className="product-badge">Novo</span>
              </div>
              <div className="product-info">
                <h3 className="product-name">Blazer Estruturado</h3>
                <p className="product-category">Moda Feminina</p>
                <div className="product-price">
                  <span className="price-current">KZ 89,90</span>
                  <span className="price-old">KZ 129,90</span>
                </div>
                <button className="add-cart-btn" onClick={handleAddToCart}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>

            {/* Product 2 */}
            <div className="product-card">
              <div className="product-image">
                <img src="https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop" alt="Vestido Primavera" />
                <span className="product-badge">-30%</span>
              </div>
              <div className="product-info">
                <h3 className="product-name">Vestido Floral</h3>
                <p className="product-category">Moda Feminina</p>
                <div className="product-price">
                  <span className="price-current">KZ 69,90</span>
                  <span className="price-old">KZ 99,90</span>
                </div>
                <button className="add-cart-btn" onClick={handleAddToCart}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>

            {/* Product 3 */}
            <div className="product-card">
              <div className="product-image">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjRJC0p32UH1Om8RdrpmwBgNg47A7U01b3og&s" alt="Ténis Casual" />
              </div>
              <div className="product-info">
                <h3 className="product-name">Ténis Classic</h3>
                <p className="product-category">Calçado</p>
                <div className="product-price">
                  <span className="price-current">KZ 79,90</span>
                </div>
                <button className="add-cart-btn" onClick={handleAddToCart}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>

            {/* Product 4 */}
            <div className="product-card">
              <div className="product-image">
                <img src="https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=400&h=500&fit=crop" alt="Camisa Masculina" />
                <span className="product-badge">Novo</span>
              </div>
              <div className="product-info">
                <h3 className="product-name">Camisa Linho</h3>
                <p className="product-category">Moda Masculina</p>
                <div className="product-price">
                  <span className="price-current">KZ 54,90</span>
                </div>
                <button className="add-cart-btn" onClick={handleAddToCart}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>

            {/* Product 5 */}
            <div className="product-card">
              <div className="product-image">
                <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop" alt="Botas Elegantes" />
                <span className="product-badge">-25%</span>
              </div>
              <div className="product-info">
                <h3 className="product-name">Botas Chelsea</h3>
                <p className="product-category">Calçado</p>
                <div className="product-price">
                  <span className="price-current">KZ 119,90</span>
                  <span className="price-old">KZ 159,90</span>
                </div>
                <button className="add-cart-btn" onClick={handleAddToCart}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>

            {/* Product 6 */}
            <div className="product-card">
              <div className="product-image">
                <img src="https://www.spacelook.com.br/cdn/shop/files/1661146477a4c5aa3523cffd2d357408b1413f2950_800x.jpg?v=1723725052" alt="Calças Jeans" />
              </div>
              <div className="product-info">
                <h3 className="product-name">Jeans Slim Fit</h3>
                <p className="product-category">Moda Feminina</p>
                <div className="product-price">
                  <span className="price-current">KZ 64,90</span>
                </div>
                <button className="add-cart-btn" onClick={handleAddToCart}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <img src="https://s.alicdn.com/@sc04/kf/H284151e0ec9c40f998bf63fa99d10d14m/Men-s-Suit-2-Pieces-African-Clothing-Workwear-Style-Simple-Suit-for-Men-Slim-Fit-Suit-Stand-Collar-Safari.jpg" alt="Calças Jeans" />
              </div>
              <div className="product-info">
                <h3 className="product-name">Fato Safari</h3>
                <p className="product-category">Moda Masculino</p>
                <div className="product-price">
                  <span className="price-current">KZ 4 000,90</span>
                </div>
                <button className="add-cart-btn" onClick={handleAddToCart}>
                  Adicionar ao Carrinho
                </button>
              </div>
            </div>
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
    </>
  );
}
