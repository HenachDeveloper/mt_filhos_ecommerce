'use client';

import { useState } from 'react';
import { Nav, Footer, PageHero, ProductGrid } from '../../shared';
import type { Product } from '../../shared';

const calcadoProducts: Product[] = [
  {
    id: 401, name: 'Botas Chelsea Couro', category: 'Calçado Feminino',
    price: 'KZ 119,90', oldPrice: 'KZ 159,90', badge: '-25%',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Castanho', hex: '#6b3f2a' }, { name: 'Preto', hex: '#1a1a1a' }, { name: 'Camel', hex: '#c19a6b' }],
    description: 'Botas Chelsea em couro genuíno com elásticos laterais. Sola de borracha resistente para máximo conforto.',
  },
  {
    id: 402, name: 'Ténis Classic White', category: 'Calçado Unissexo',
    price: 'KZ 79,90', badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Branco', hex: '#f5f5f5' }, { name: 'Preto', hex: '#1a1a1a' }, { name: 'Cinza', hex: '#8a8a8a' }],
    description: 'Ténis clássico de couro sintético com palmilha de memória. Design atemporal para qualquer estilo.',
  },
  {
    id: 403, name: 'Sandália Strappy Dourada', category: 'Calçado Feminino',
    price: 'KZ 64,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Dourado', hex: '#d4a84b' }, { name: 'Prateado', hex: '#c0c0c0' }, { name: 'Preto', hex: '#1a1a1a' }],
    description: 'Sandália de tiras finas em verniz dourado com salto bloco confortável. Elegância para noites especiais.',
  },
  {
    id: 404, name: 'Oxford Clássico Masculino', category: 'Calçado Masculino',
    price: 'KZ 109,90', oldPrice: 'KZ 149,90', badge: '-27%',
    image: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Preto', hex: '#1a1a1a' }, { name: 'Castanho Escuro', hex: '#4a2a1a' }],
    description: 'Oxford de couro genuíno com sola em couro e borracha. O clássico perfeito para fatos e looks formais.',
  },
  {
    id: 405, name: 'Ténis Chunky Platform', category: 'Calçado Feminino',
    price: 'KZ 89,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Branco', hex: '#f5f5f5' }, { name: 'Bege', hex: '#d4b896' }, { name: 'Preto', hex: '#1a1a1a' }],
    description: 'Ténis chunky com plataforma de 5cm e sola dentada. A tendência street style para looks urbanos.',
  },
  {
    id: 406, name: 'Mocassim Couro Borla', category: 'Calçado Masculino',
    price: 'KZ 94,90', badge: 'Destaque',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Camel', hex: '#c19a6b' }, { name: 'Borgonha', hex: '#6b1a2a' }, { name: 'Preto', hex: '#1a1a1a' }],
    description: 'Mocassim de couro com detalhe borla e sola em borracha antiderrapante. Elegância casual masculina.',
  },
  {
    id: 407, name: 'Mule Salto Médio', category: 'Calçado Feminino',
    price: 'KZ 74,90', oldPrice: 'KZ 99,90', badge: '-25%',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Nude', hex: '#d4b896' }, { name: 'Preto', hex: '#1a1a1a' }, { name: 'Castanho', hex: '#6b3f2a' }],
    description: 'Mule de salto bloco médio em pele com bico quadrado. Conforto e tendência numa peça versátil.',
  },
  {
    id: 408, name: 'Sapatilha Running Lite', category: 'Calçado Desportivo',
    price: 'KZ 84,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Branco/Azul', hex: '#4a7fa5' }, { name: 'Preto/Vermelho', hex: '#8a1a1a' }, { name: 'Cinza/Verde', hex: '#6a8a6a' }],
    description: 'Sapatilha de running com amortecimento EVA e upper em mesh respirável. Leveza e suporte para corridas.',
  },
];

const categories = [
  { name: 'Feminino', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=300&fit=crop', count: 24 },
  { name: 'Masculino', img: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=300&h=300&fit=crop', count: 18 },
  { name: 'Desportivo', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop', count: 12 },
  { name: 'Sandálias', img: 'https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=300&h=300&fit=crop', count: 16 },
];

export default function CalcadoPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [cartCount] = useState(3);
  const filters = ['Todos', 'Feminino', 'Masculino', 'Desportivo', 'Sandálias'];

  const filtered = activeFilter === 'Todos'
    ? calcadoProducts
    : calcadoProducts.filter(p => p.category.toLowerCase().includes(activeFilter.toLowerCase()));

  return (
    <>
      <Nav cartCount={cartCount} />

      <PageHero
        tag="Calçado · Verão 2026"
        title="Cada Passo com Estilo"
        description="De ténis a saltos, de botas a sandálias. Uma seleção cuidada de calçado para todos os momentos e estilos de vida."
        image="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop"
        accent="#6b3f2a"
        bg="linear-gradient(135deg, #fdf6f0 0%, #f5e6d8 100%)"
      />

      {/* Category Icons */}
      <section className="shoe-categories">
        <div className="products-container">
          <h2 className="section-title">Categorias</h2>
          <div className="shoe-cat-grid">
            {categories.map(cat => (
              <div className="shoe-cat-card" key={cat.name}>
                <div className="shoe-cat-img">
                  <img src={cat.img} alt={cat.name} />
                </div>
                <span className="shoe-cat-name">{cat.name}</span>
                <span className="shoe-cat-count">{cat.count} artigos</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products">
        <div className="products-container">
          <div className="filter-header">
            <h2 className="section-title" style={{ margin: 0 }}>Todo o Calçado</h2>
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

      {/* Care Banner */}
      <div className="care-banner">
        <div className="care-banner-inner">
          <div className="care-item"><span>🧴</span><p>Produtos de cuidado para couro e tecido</p></div>
          <div className="care-divider" />
          <div className="care-item"><span>📦</span><p>Entrega em caixa própria para calçado</p></div>
          <div className="care-divider" />
          <div className="care-item"><span>↩️</span><p>Troca de tamanho gratuita em 30 dias</p></div>
        </div>
      </div>

      <Footer />
    </>
  );
}
