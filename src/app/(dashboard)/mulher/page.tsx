'use client';

import { useState } from 'react';
import { Nav, Footer, PageHero, ProductGrid } from '../../shared';
import type { Product } from '../../shared';

const mulherProducts: Product[] = [
  {
    id: 201, name: 'Vestido Floral Midi', category: 'Moda Feminina',
    price: 'KZ 79,90', oldPrice: 'KZ 109,90', badge: '-27%',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Rosa', hex: '#e8a0b0' }, { name: 'Lilás', hex: '#b09cc8' }, { name: 'Branco', hex: '#f5f0eb' }],
    description: 'Vestido floral midi com tecido fluido e estampa exclusiva. Ideal para ocasiões especiais e passeios no verão.',
  },
  {
    id: 202, name: 'Blazer Estruturado Rosa', category: 'Moda Feminina',
    price: 'KZ 94,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4462?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Rosa Pó', hex: '#e8b4c0' }, { name: 'Bege', hex: '#d4b896' }, { name: 'Preto', hex: '#1a1a1a' }],
    description: 'Blazer estruturado com lapela e forro interno. Elegante e versátil, perfeito do escritório ao jantar.',
  },
  {
    id: 203, name: 'Calças Wide Leg', category: 'Moda Feminina',
    price: 'KZ 69,90',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Areia', hex: '#d4c4a8' }, { name: 'Preto', hex: '#1a1a1a' }, { name: 'Camel', hex: '#c19a6b' }],
    description: 'Calças wide leg em tecido de linho com cintura alta. O corte amplo proporciona conforto e elegância.',
  },
  {
    id: 204, name: 'Blusa Seda Tie Dye', category: 'Moda Feminina',
    price: 'KZ 54,90', oldPrice: 'KZ 74,90', badge: '-25%',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Azul Oceano', hex: '#4a7fa5' }, { name: 'Rosa Coral', hex: '#e8907a' }],
    description: 'Blusa em seda natural com estampa tie dye artesanal. Cada peça é única, criada com técnicas tradicionais.',
  },
  {
    id: 205, name: 'Saia Midi Plissada', category: 'Moda Feminina',
    price: 'KZ 59,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1582533561751-ef6f6ab93a2e?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Terracota', hex: '#c0784a' }, { name: 'Sage', hex: '#8aab8a' }, { name: 'Nude', hex: '#d4b896' }],
    description: 'Saia midi plissada com elástico na cintura e acabamento impecável. Movimento e feminilidade em cada passo.',
  },
  {
    id: 206, name: 'Conjunto Linho Bege', category: 'Moda Feminina',
    price: 'KZ 129,90', oldPrice: 'KZ 169,90', badge: '-23%',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4462?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Bege Natural', hex: '#d4c4a8' }, { name: 'Branco', hex: '#f5f0eb' }],
    description: 'Conjunto de blazer e calças em linho premium. Look completo e sofisticado para qualquer ocasião formal.',
  },
  {
    id: 207, name: 'T-shirt Bordada Premium', category: 'Moda Feminina',
    price: 'KZ 34,90',
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Branco', hex: '#f5f0eb' }, { name: 'Preto', hex: '#1a1a1a' }, { name: 'Lavanda', hex: '#b09cc8' }],
    description: 'T-shirt de algodão pima com bordado floral artesanal. Básico elevado que transforma qualquer look.',
  },
  {
    id: 208, name: 'Vestido Crochet Praia', category: 'Moda Feminina',
    price: 'KZ 64,90', badge: 'Novo',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&h=1000&fit=crop',
    ],
    colors: [{ name: 'Branco Natural', hex: '#f5f0eb' }, { name: 'Areia', hex: '#d4c4a8' }],
    description: 'Vestido curto de crochet artesanal, ideal como saída de praia ou look de verão. Trabalho manual único.',
  },
];

const lookbooks = [
  {
    title: 'Look Casual Chic',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&h=650&fit=crop',
    items: ['Blazer Rosa', 'Calças Wide Leg', 'Sandálias Strappy'],
  },
  {
    title: 'Verão na Cidade',
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&h=650&fit=crop',
    items: ['Vestido Floral', 'Colar Layered', 'Ténis Chunky'],
  },
  {
    title: 'Elegância Atemporal',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=650&fit=crop',
    items: ['Conjunto Linho', 'Mala Tote', 'Mules Bege'],
  },
];

const filters = ['Todos', 'Vestidos', 'Blazers', 'Calças', 'Blusas', 'Conjuntos'];

export default function MulherPage() {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [cartCount] = useState(3);

  return (
    <>
      <Nav cartCount={cartCount} />

      <PageHero
        tag="Coleção Feminina · Verão 2026"
        title="Elegância que Inspira"
        description="Peças femininas que celebram a sua individualidade. Do casual sofisticado ao elegante formal, sempre com estilo."
        image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1000&fit=crop"
        accent="#c0784a"
        bg="linear-gradient(135deg, #fff8f0 0%, #fdecd8 100%)"
      />

      {/* Lookbook Section */}
      <section className="lookbook-section">
        <div className="products-container">
          <h2 className="section-title">Lookbook da Estação</h2>
          <div className="lookbook-grid">
            {lookbooks.map((look) => (
              <div className="lookbook-card" key={look.title}>
                <div className="lookbook-img-wrap">
                  <img src={look.img} alt={look.title} />
                  <div className="lookbook-overlay">
                    <span>Ver Look Completo →</span>
                  </div>
                </div>
                <div className="lookbook-info">
                  <h3>{look.title}</h3>
                  <ul>{look.items.map(i => <li key={i}>· {i}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products">
        <div className="products-container">
          <div className="filter-header">
            <h2 className="section-title" style={{ margin: 0 }}>Coleção Feminina</h2>
            <div className="filter-pills">
              {filters.map(f => (
                <button key={f} className={`filter-pill ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
          <ProductGrid products={mulherProducts} />
        </div>
      </section>

      {/* Size Guide Banner */}
      <div className="size-guide-banner">
        <div className="size-guide-inner">
          <div>
            <h3>📏 Guia de Tamanhos Feminino</h3>
            <p>Não sabe o seu tamanho? Consulte o nosso guia completo com medidas e dicas de escolha.</p>
          </div>
          <a href="#" className="cta-btn">Ver Guia</a>
        </div>
      </div>

      <Footer />
    </>
  );
}
