'use client';

import { useState } from 'react';
import { Nav, Footer, PageHero, ProductGrid } from '../../shared';
import type { Product } from '../../shared';

const homemProducts: Product[] = [
  {
    id: 301, name: 'Fato Safari Premium', category: 'Moda Masculina',
    price: 'KZ 4.000,90', badge: 'Destaque',
    image: 'https://s.alicdn.com/@sc04/kf/H284151e0ec9c40f998bf63fa99d10d14m/Men-s-Suit-2-Pieces-African-Clothing-Workwear-Style-Simple-Suit-for-Men-Slim-Fit-Suit-Stand-Collar-Safari.jpg',
    images: [
      'https://s.alicdn.com/@sc04/kf/H284151e0ec9c40f998bf63fa99d10d14m/Men-s-Suit-2-Pieces-African-Clothing-Workwear-Style-Simple-Suit-for-Men-Slim-Fit-Suit-Stand-Collar-Safari.jpg',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Khaki', hex: '#c3a882' }, { name: 'Branco', hex: '#f5f0eb' }, { name: 'Verde Militar', hex: '#4a5e3a' }],
    description: 'Fato safari de dois peças em tecido premium africano. Gola mao e corte slim que transmite elegância e modernidade.',
  },
  {
    id: 302, name: 'Camisa Linho Oxford', category: 'Moda Masculina',
    price: 'KZ 54,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Branco', hex: '#f5f0eb' }, { name: 'Azul Claro', hex: '#a8c4d4' }, { name: 'Verde Sage', hex: '#8aab8a' }],
    description: 'Camisa de linho respirável com textura oxford. Corte relaxado perfeito para o calor do verão angolano.',
  },
  {
    id: 303, name: 'Polo Piqué Clássico', category: 'Moda Masculina',
    price: 'KZ 49,90',
    image: 'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Branco', hex: '#f5f0eb' }, { name: 'Navy', hex: '#1b2a4a' }, { name: 'Vermelho', hex: '#c0392b' }],
    description: 'Polo clássico em piqué de algodão com bordado discreto. A elegância do casual num clássico intemporal.',
  },
  {
    id: 304, name: 'Fato Slim Azul Marinho', category: 'Moda Masculina',
    price: 'KZ 2.800,90', oldPrice: 'KZ 3.500,90', badge: '-20%',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Azul Marinho', hex: '#1b2a4a' }, { name: 'Carvão', hex: '#3a3a3a' }],
    description: 'Fato slim fit em lã misturada com forro em seda. Corte impecável para cerimónias e eventos formais.',
  },
  {
    id: 305, name: 'Bermuda Chino Premium', category: 'Moda Masculina',
    price: 'KZ 44,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Khaki', hex: '#c3a882' }, { name: 'Bege', hex: '#d4b896' }, { name: 'Azul', hex: '#4a6fa5' }],
    description: 'Bermuda chino de algodão com bolsos laterais e traseiros. Conforto e estilo para os dias mais quentes.',
  },
  {
    id: 306, name: 'T-shirt Organic Premium', category: 'Moda Masculina',
    price: 'KZ 29,90',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Branco', hex: '#f5f0eb' }, { name: 'Preto', hex: '#1a1a1a' }, { name: 'Cinza Mescla', hex: '#9a9a9a' }],
    description: 'T-shirt de algodão orgânico com corte regular. Básico essencial com responsabilidade ambiental.',
  },
  {
    id: 307, name: 'Casaco Trench Classic', category: 'Moda Masculina',
    price: 'KZ 189,90', oldPrice: 'KZ 249,90', badge: '-24%',
    image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Bege Clássico', hex: '#d4b896' }, { name: 'Preto', hex: '#1a1a1a' }],
    description: 'Trench coat clássico em gabardine com cinto e dupla botoneira. Um investimento de moda que dura décadas.',
  },
  {
    id: 308, name: 'Camisa Flanela Quadrados', category: 'Moda Masculina',
    price: 'KZ 47,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Vermelho/Preto', hex: '#8a1a1a' }, { name: 'Azul/Cinza', hex: '#4a6fa5' }],
    description: 'Camisa de flanela macia com padrão xadrez clássico. Perfeita para o outono, casual e versátil.',
  },
];

const styleGuide = [
  { title: 'Casual Urbano', desc: 'T-shirt + Bermuda Chino + Ténis', img: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=300&h=380&fit=crop' },
  { title: 'Smart Casual', desc: 'Polo + Chinos + Mocassins', img: 'https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=300&h=380&fit=crop' },
  { title: 'Formal Moderno', desc: 'Fato Slim + Camisa + Oxford', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&h=380&fit=crop' },
  { title: 'África Contemporânea', desc: 'Fato Safari + Mocassins', img: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=300&h=380&fit=crop' },
];

export default function HomemPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [cartCount] = useState(3);
  const filters = ['Todos', 'Camisas', 'Fatos', 'Polos', 'Casacos'];

  return (
    <>
      <Nav cartCount={cartCount} />

      <PageHero
        tag="Coleção Masculina · Verão 2026"
        title="O Seu Estilo, Sua Identidade"
        description="Peças pensadas para o homem moderno. Qualidade superior, cortes impecáveis e materiais que resistem ao teste do tempo."
        image="https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&h=1000&fit=crop"
        accent="#1b4a6b"
        bg="linear-gradient(135deg, #f0f6ff 0%, #dceeff 100%)"
      />

      {/* Style Guide */}
      <section className="style-guide-section">
        <div className="products-container">
          <h2 className="section-title">Guia de Estilo Masculino</h2>
          <div className="style-guide-grid">
            {styleGuide.map(style => (
              <div className="style-guide-card" key={style.title}>
                <div className="style-guide-img">
                  <img src={style.img} alt={style.title} />
                </div>
                <h4>{style.title}</h4>
                <p>{style.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products">
        <div className="products-container">
          <div className="filter-header">
            <h2 className="section-title" style={{ margin: 0 }}>Coleção Masculina</h2>
            <div className="filter-pills">
              {filters.map(f => (
                <button key={f} className={`filter-pill ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
          <ProductGrid products={homemProducts} />
        </div>
      </section>

      {/* Promo Banner */}
      <div className="promo-banner" style={{ background: 'linear-gradient(135deg, #1b2a4a, #2a4a6a)' }}>
        <div className="promo-banner-inner">
          <div>
            <h3>👔 Fatos sob Medida</h3>
            <p>Encomende o seu fato personalizado com medidas exactas e escolha de tecido. Entrega em 15 dias úteis.</p>
          </div>
          <a href="#" className="cta-btn" style={{ background: '#fff', color: '#1b2a4a' }}>Encomendar Agora</a>
        </div>
      </div>

      {/* Size Guide */}
      <div className="size-guide-banner">
        <div className="size-guide-inner">
          <div>
            <h3>📏 Guia de Tamanhos Masculino</h3>
            <p>Encontre o tamanho certo para camisas, fatos e calças com o nosso guia detalhado.</p>
          </div>
          <a href="#" className="cta-btn">Ver Guia</a>
        </div>
      </div>

      <Footer />
    </>
  );
}
