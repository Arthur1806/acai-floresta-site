/**
 * Sabores em destaque — nomes e fotos do cardápio oficial da loja no iFood
 * (imagens fornecidas pelo responsável pelo site em 11/11/2026).
 * Preços, tamanhos e disponibilidade NÃO são exibidos: o cliente confere no iFood.
 */
import type { ImageMetadata } from 'astro';
import tradicional from '../assets/cardapio/acai-tradicional.avif';
import ninho from '../assets/cardapio/acai-creme-ninho.avif';
import morango from '../assets/cardapio/casadinho-morango.avif';
import maracuja from '../assets/cardapio/casadinho-maracuja.avif';
import cupuacu from '../assets/cardapio/casadinho-cupuacu.avif';

export interface Flavor {
  id: string;
  name: string;
  kicker: string;
  description: string;
  image: ImageMetadata;
  alt: string;
  /** Cor do segundo creme (amostra e fundo do card). */
  swatch: string;
  tint: string;
  featured?: boolean;
}

export const flavors: Flavor[] = [
  {
    id: 'tradicional',
    name: 'Açaí Tradicional',
    kicker: 'Puro',
    description: 'Só açaí: cremoso, intenso e com o sabor original do fruto.',
    image: tradicional,
    alt: 'Pote de Açaí Tradicional da Açaí Floresta, com açaí cremoso em espiral',
    swatch: '#4a1a6b',
    tint: '#efe5fa',
    featured: true,
  },
  {
    id: 'ninho',
    name: 'Açaí & Creme Ninho',
    kicker: 'Meio a meio',
    description: 'Metade açaí, metade creme Ninho.',
    image: ninho,
    alt: 'Pote da Açaí Floresta com metade açaí e metade creme Ninho',
    swatch: '#ead9bb',
    tint: '#f8f1e4',
  },
  {
    id: 'morango',
    name: 'Casadinho Açaí & Creme de Morango',
    kicker: 'Casadinho',
    description: 'Metade açaí, metade creme de morango.',
    image: morango,
    alt: 'Pote da Açaí Floresta com metade açaí e metade creme de morango',
    swatch: '#ef9aa5',
    tint: '#fcebed',
  },
  {
    id: 'maracuja',
    name: 'Casadinho Açaí & Creme de Maracujá',
    kicker: 'Casadinho',
    description: 'Metade açaí, metade creme de maracujá.',
    image: maracuja,
    alt: 'Pote da Açaí Floresta com metade açaí e metade creme de maracujá',
    swatch: '#f4bf3a',
    tint: '#fdf3d9',
  },
  {
    id: 'cupuacu',
    name: 'Casadinho Açaí & Creme de Cupuaçu',
    kicker: 'Casadinho',
    description: 'Metade açaí, metade creme de cupuaçu.',
    image: cupuacu,
    alt: 'Pote da Açaí Floresta com metade açaí e metade creme de cupuaçu',
    swatch: '#efdcaa',
    tint: '#f9f3e1',
  },
];
