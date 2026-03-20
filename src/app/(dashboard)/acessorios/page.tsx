'use client';

import { useState } from 'react';
import { Nav, Footer, PageHero, ProductGrid } from '../../shared';
import type { Product } from '../../shared';

const acessoriosProducts: Product[] = [
  {
    id: 501, name: 'Colar Layered Dourado', category: 'Joalharia',
    price: 'KZ 29,90', badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Dourado', hex: '#d4a84b' }, { name: 'Prateado', hex: '#c0c0c0' }],
    description: 'Conjunto de três colares layered em banho de ouro 18k. Delicadeza e sofisticação para qualquer look.',
  },
  {
    id: 502, name: 'Relógio Minimalista', category: 'Relógios',
    price: 'KZ 189,90', oldPrice: 'KZ 249,90', badge: '-24%',
    image: 'https://relogiosbenyar.com.br/cdn/shop/products/HTB1SsmMOZfpK1RjSZFOq6y6nFXak.jpg?v=1671653205',
    images: [
      'https://relogiosbenyar.com.br/cdn/shop/products/HTB1SsmMOZfpK1RjSZFOq6y6nFXak.jpg?v=1671653205',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Dourado/Branco', hex: '#d4a84b' }, { name: 'Prateado/Preto', hex: '#c0c0c0' }, { name: 'Rosé', hex: '#e8a0a0' }],
    description: 'Relógio de quartzo com mostrador minimalista e bracelete em aço inoxidável. Elegância discreta no seu pulso.',
  },
  {
    id: 503, name: 'Mala Tote Couro', category: 'Malas',
    price: 'KZ 149,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4462?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Camel', hex: '#c19a6b' }, { name: 'Preto', hex: '#1a1a1a' }, { name: 'Bordô', hex: '#6b1a2a' }],
    description: 'Mala tote em couro genuíno com forro interior e bolsos organizadores. Espaçosa e elegante para o dia a dia.',
  },
  {
    id: 504, name: 'Brincos Argola Oversize', category: 'Joalharia',
    price: 'KZ 19,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Dourado', hex: '#d4a84b' }, { name: 'Prateado', hex: '#c0c0c0' }],
    description: 'Brincos argola oversize em banho de ouro. Statement piece que transforma qualquer look básico.',
  },
  {
    id: 505, name: 'Cinturão Couro Trançado', category: 'Cinturões',
    price: 'KZ 34,90',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Castanho', hex: '#6b3f2a' }, { name: 'Preto', hex: '#1a1a1a' }, { name: 'Camel', hex: '#c19a6b' }],
    description: 'Cinturão em couro genuíno com padrão trançado artesanal e fivela dourada. Detalhe que faz diferença.',
  },
  {
    id: 506, name: 'Óculos Sol Quadrado', category: 'Óculos',
    price: 'KZ 44,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Tartaruga', hex: '#8a5a2a' }, { name: 'Preto', hex: '#1a1a1a' }, { name: 'Transparente', hex: '#e0d8cc' }],
    description: 'Óculos de sol com armação quadrada e lentes UV400. Proteção solar com muito estilo.',
  },
  {
    id: 507, name: 'Pulseira Charm Dourada', category: 'Joalharia',
    price: 'KZ 24,90', oldPrice: 'KZ 34,90', badge: '-29%',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Dourado', hex: '#d4a84b' }, { name: 'Prateado', hex: '#c0c0c0' }, { name: 'Rosé', hex: '#e8a0a0' }],
    description: 'Pulseira ajustável com pendentes charm em banho de ouro. Peça delicada para uso diário ou ocasiões especiais.',
  },
  {
    id: 508, name: 'Carteira Couro Slim', category: 'Carteiras',
    price: 'KZ 54,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Preto', hex: '#1a1a1a' }, { name: 'Castanho', hex: '#6b3f2a' }, { name: 'Camel', hex: '#c19a6b' }],
    description: 'Carteira slim em couro vegetal com 6 slots para cartões e bolso para notas. Discreta e funcional.',
  },
];

const catIcons = [
  { name: 'Joalharia', icon: '💍', count: 28 },
  { name: 'Malas', icon: '👜', count: 15 },
  { name: 'Relógios', icon: '⌚', count: 12 },
  { name: 'Óculos', icon: '🕶️', count: 10 },
  { name: 'Cinturões', icon: '👔', count: 8 },
  { name: 'Carteiras', icon: '💼', count: 14 },
];

const filters = ['Todos', 'Joalharia', 'Malas', 'Relógios', 'Óculos', 'Cinturões'];

export default function AcessoriosPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [cartCount] = useState(3);

  const filtered = activeFilter === 'Todos'
    ? acessoriosProducts
    : acessoriosProducts.filter(p => p.category.toLowerCase().includes(activeFilter.toLowerCase()));

  return (
    <>
      <Nav cartCount={cartCount} />

      <PageHero
        tag="Acessórios · Verão 2026"
        title="O Detalhe que não Faz a Diferença"
        description="Os acessórios certos elevam qualquer look. Descubra joalharia, malas, relógios e muito mais para completar o seu estilo."
        image="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&h=1000&fit=crop"
        accent="#d4a84b"
        bg="linear-gradient(135deg, #fffbf0 0%, #fef3d0 100%)"
      />

      {/* Category Icons */}
      <section className="acc-categories">
        <div className="products-container">
          <div className="acc-cat-grid">
            {catIcons.map(cat => (
              <div className="acc-cat-item" key={cat.name}>
                <div className="acc-cat-icon">{cat.icon}</div>
                <span className="acc-cat-name">{cat.name}</span>
                <span className="acc-cat-count">{cat.count} peças</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products">
        <div className="products-container">
          <div className="filter-header">
            <h2 className="section-title" style={{ margin: 0 }}>Todos os Acessórios</h2>
            <div className="filter-pills">
              {filters.map(f => (
                <button key={f} className={`filter-pill ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
          <ProductGrid products={filtered} />
        </div>
      </section>

      {/* Gift Banner */}
      <div className="gift-banner">
        <div className="gift-banner-inner">
          <div className="gift-icon">🎁</div>
          <div className="gift-text">
            <h3>Embrulho de Oferta Gratuito</h3>
            <p>Todos os acessórios incluem embrulho premium gratuito. Perfeito para presentes em qualquer ocasião.</p>
          </div>
          <a href="#" className="cta-btn" style={{ background: '#d4a84b' }}>Saber Mais</a>
        </div>
      </div>

      {/* Editorial: How to Style */}
      <section className="how-to-style">
        <div className="products-container">
          <h2 className="section-title">Como Usar · Dicas de Estilo</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-num">01</div>
              <h4>Regra do Três</h4>
              <p>Combine no máximo 3 peças de joalharia. Argolas + colar + pulseira — o trio perfeito para qualquer look.</p>
            </div>
            <div className="tip-card">
              <div className="tip-num">02</div>
              <h4>Mixing Metais</h4>
              <p>Dourado e prateado juntos é tendência. A chave é manter um dos metais como dominante e o outro como acento.</p>
            </div>
            <div className="tip-card">
              <div className="tip-num">03</div>
              <h4>Mala vs. Ocasião</h4>
              <p>Tote para o dia a dia, clutch para o jantar, crossbody para o fim de semana. Cada momento pede a sua mala.</p>
            </div>
            <div className="tip-card">
              <div className="tip-num">04</div>
              <h4>Relógio como Joia</h4>
              <p>Um bom relógio é o acessório que nunca falha. Opte por designs minimalistas que combinam com tudo.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
