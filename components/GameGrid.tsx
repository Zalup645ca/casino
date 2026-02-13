
import React, { useState } from 'react';
import { GAMES } from '../constants';
import GameCard from './GameCard';
import { Game } from '../types';
import { Filter, Search, ChevronRight, Zap, Target, Star, Tv2, BarChart3, TrendingUp, ChevronLeft, Dices } from 'lucide-react';

interface GameGridProps {
  onGameClick: (game: Game) => void;
}

const GameGrid: React.FC<GameGridProps> = ({ onGameClick }) => {
  const trendingGames = GAMES.filter(g => g.players && g.players > 70);
  const quickGames = GAMES.filter(g => g.category === 'MiniGames');
  const tableGames = GAMES.filter(g => g.category === 'Table');

  return (
    <section className="py-8 space-y-16">
      {/* 1. Trending Games Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-[#c8102e]" />
            <h2 className="text-2xl font-black font-heading tracking-tight uppercase">Игры в тренде</h2>
          </div>
          <div className="flex gap-2">
             <button className="p-2 glass-panel border-white/10 rounded-xl hover:bg-white/5 transition-all opacity-40">
               <ChevronLeft className="w-5 h-5" />
             </button>
             <button className="p-2 glass-panel border-white/10 rounded-xl hover:bg-white/5 transition-all">
               <ChevronRight className="w-5 h-5" />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-4 px-2">
           {trendingGames.slice(0, 8).map(game => (
             <GameCard key={game.id} game={game} onClick={() => onGameClick(game)} />
           ))}
        </div>
      </div>

      {/* 2. Table Games & Roulette Section (New) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <Target className="w-6 h-6 text-[#c8102e]" />
            <h2 className="text-2xl font-black font-heading tracking-tight uppercase">Настольные игры и Рулетки</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-4 px-2">
           {tableGames.map(game => (
             <GameCard key={game.id} game={game} onClick={() => onGameClick(game)} />
           ))}
        </div>
      </div>

      {/* 3. Quick Games Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-[#c8102e]" />
            <h2 className="text-2xl font-black font-heading tracking-tight uppercase">Быстрые игры</h2>
          </div>
        </div>

        <div className="bg-[#0a0a0a] p-6 rounded-[2.5rem] border border-white/5 space-y-8">
           <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="relative flex-1 max-w-lg">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                 <input 
                    type="text" 
                    placeholder="Найдите свою игру" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm focus:border-[#c8102e]/50 outline-none transition-all"
                 />
              </div>
              <div className="flex gap-3">
                 <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs font-black hover:text-white transition-all flex items-center gap-2">
                    <Filter className="w-4 h-4" /> Фильтр
                 </button>
                 <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs font-black hover:text-white transition-all flex items-center gap-2">
                    Сортировка
                 </button>
              </div>
           </div>

           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {quickGames.map(game => (
                <GameCard key={game.id} game={game} onClick={() => onGameClick(game)} />
              ))}
           </div>
        </div>
      </div>

      {/* Bonus CTA Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#c8102e] to-[#8b0000] p-10 rounded-[3rem] relative overflow-hidden group cursor-pointer h-64">
           <div className="relative z-10">
             <h3 className="text-3xl font-black mb-2 uppercase tracking-tighter">LIVE CASINO</h3>
             <p className="text-white/70 text-sm mb-6 font-medium">Real dealers. Real time.</p>
             <button className="px-8 py-3 bg-black text-white font-black text-xs rounded-full group-hover:scale-110 transition-transform">PLAY TABLES</button>
           </div>
           <div className="absolute right-[-10%] bottom-[-10%] opacity-20 transform group-hover:rotate-12 transition-transform">
             <Tv2 className="w-48 h-48" />
           </div>
        </div>
        <div className="bg-[#111] border border-white/5 p-10 rounded-[3rem] relative overflow-hidden group cursor-pointer hover:border-[#c8102e]/50 transition-all h-64">
           <div className="relative z-10">
             <h3 className="text-3xl font-black mb-2 uppercase tracking-tighter">ORIGINALS</h3>
             <p className="text-slate-500 text-sm mb-6 font-medium">Stake exclusive fair titles.</p>
             <button className="px-8 py-3 bg-[#c8102e] text-white font-black text-xs rounded-full group-hover:scale-110 transition-transform">PLAY ORIGINALS</button>
           </div>
           <div className="absolute right-[-10%] bottom-[-10%] opacity-10 transform group-hover:rotate-12 transition-transform">
             <Dices className="w-48 h-48" />
           </div>
        </div>
        <div className="bg-[#111] border border-white/5 p-10 rounded-[3rem] relative overflow-hidden group cursor-pointer hover:border-[#c8102e]/50 transition-all h-64">
           <div className="relative z-10">
             <h3 className="text-3xl font-black mb-2 uppercase tracking-tighter">SPORTSBOOK</h3>
             <p className="text-slate-500 text-sm mb-6 font-medium">Bet on 40+ global sports.</p>
             <button className="px-8 py-3 bg-white text-black font-black text-xs rounded-full group-hover:scale-110 transition-transform">BET NOW</button>
           </div>
           <div className="absolute right-[-10%] bottom-[-10%] opacity-10 transform group-hover:rotate-12 transition-transform">
             <BarChart3 className="w-48 h-48" />
           </div>
        </div>
      </div>
    </section>
  );
};

export default GameGrid;
