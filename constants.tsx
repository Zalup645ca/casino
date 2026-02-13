
import React from 'react';
import { Game } from './types';
import { Shield, Zap, Award, TrendingUp } from 'lucide-react';

export const GAMES: Game[] = [
  // Roulette Variants
  { 
    id: 'roulette_classic', 
    title: 'Classic Roulette', 
    category: 'Table', 
    image: 'https://images.unsplash.com/photo-1596742572445-d93531c446bd?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Vortex Originals', 
    rtp: '97.30%', 
    volatility: 'Medium', 
    maxWin: '36x',
    gameType: 'roulette',
    themeColor: '#c8102e'
  },
  { 
    id: 'roulette_neon', 
    title: 'Neon Vortex Roulette', 
    category: 'Table', 
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Vortex Originals', 
    rtp: '97.30%', 
    volatility: 'Medium', 
    maxWin: '36x',
    gameType: 'roulette',
    themeColor: '#00f0ff'
  },
  { 
    id: 'roulette_gold', 
    title: 'Imperial Gold Roulette', 
    category: 'Table', 
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Vortex Originals', 
    rtp: '97.30%', 
    volatility: 'Medium', 
    maxWin: '36x',
    gameType: 'roulette',
    themeColor: '#ffd700'
  },

  // Slots (Screenshot Styles)
  { 
    id: 'sweet_bonanza_1000', 
    title: 'Sweet Bonanza 1000', 
    category: 'Slots', 
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Pragmatic Play', 
    rtp: '96.53%', 
    volatility: 'High', 
    maxWin: '25,000x',
    isHot: true,
    themeColor: '#ff4d6d',
    gameType: 'slot',
    players: 427
  },
  { 
    id: 'gates_olympus_1000', 
    title: 'Gates of Olympus 1000', 
    category: 'Slots', 
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Pragmatic Play', 
    rtp: '96.50%', 
    volatility: 'Extreme', 
    maxWin: '15,000x',
    players: 403,
    themeColor: '#ffd700',
    gameType: 'slot'
  },
  { 
    id: 'cyber_gems', 
    title: 'Cyber Gems X', 
    category: 'Slots', 
    image: 'https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Vortex Studio', 
    rtp: '98.00%', 
    volatility: 'High', 
    maxWin: '50,000x',
    themeColor: '#a855f7',
    gameType: 'slot'
  },

  // Originals & Mini Games
  { 
    id: 'vortex_plinko', 
    title: 'Plinko Vortex', 
    category: 'MiniGames', 
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Vortex Originals', 
    rtp: '99.00%', 
    volatility: 'Low', 
    maxWin: '1,000x',
    gameType: 'crash',
    themeColor: '#c8102e'
  },
  { 
    id: 'vortex_3d_dice', 
    title: 'Vortex Dice 3D', 
    category: 'MiniGames', 
    image: 'https://images.unsplash.com/photo-1595764430185-e9752e4149e7?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Vortex Originals', 
    rtp: '99.00%', 
    volatility: 'Medium', 
    maxWin: '6x',
    gameType: 'crash',
    themeColor: '#ef4444'
  },

  // Table Games
  { 
    id: 'vortex_blackjack', 
    title: 'Blackjack', 
    category: 'Table', 
    image: 'https://images.unsplash.com/photo-1511193311914-0346ca9b3970?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Vortex Originals', 
    rtp: '99.60%', 
    volatility: 'Medium', 
    maxWin: '2.5x',
    gameType: 'crash',
    themeColor: '#22c55e'
  },
  { 
    id: 'vortex_baccarat', 
    title: 'Baccarat', 
    category: 'Table', 
    image: 'https://images.unsplash.com/photo-1595764430185-e9752e4149e7?auto=format&fit=crop&q=80&w=400&h=500', 
    provider: 'Vortex Originals', 
    rtp: '98.94%', 
    volatility: 'Medium', 
    maxWin: '9x',
    gameType: 'crash',
    themeColor: '#a855f7'
  }
];

export const BENEFITS = [
  {
    icon: <Shield className="w-8 h-8 text-[#c8102e]" />,
    title: 'SECURE INFRASTRUCTURE',
    description: 'Vortex uses military-grade encryption and cold-storage solutions for all funds.'
  },
  {
    icon: <Zap className="w-8 h-8 text-[#c8102e]" />,
    title: 'LIGHTNING WITHDRAWALS',
    description: 'Experience the fastest payouts in the industry, powered by our automated system.'
  },
  {
    icon: <Award className="w-8 h-8 text-[#c8102e]" />,
    title: 'VIP ELITE PROGRAM',
    description: 'Exclusive rewards, personalized bonuses, and dedicated account management.'
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-[#c8102e]" />,
    title: 'COMPETITIVE EDGE',
    description: 'Our house edge is among the lowest in the market, giving you more ways to win.'
  }
];

export const CRYPTOS = [
  { name: 'Bitcoin', symbol: 'BTC', color: '#F7931A' },
  { name: 'Ethereum', symbol: 'ETH', color: '#627EEA' },
  { name: 'Tether', symbol: 'USDT', color: '#26A17B' },
  { name: 'Solana', symbol: 'SOL', color: '#14F195' },
  { name: 'Dogecoin', symbol: 'DOGE', color: '#C2A633' },
  { name: 'Litecoin', symbol: 'LTC', color: '#345D9D' },
];
