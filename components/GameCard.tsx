
import React from 'react';
import { Game } from '../types';
import { Play, Users, BarChart } from 'lucide-react';

interface GameCardProps {
  game: Game;
  onClick?: () => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative aspect-[3/4] rounded-2xl overflow-hidden glass-panel card-hover transition-all duration-300 cursor-pointer"
    >
      {/* Image */}
      <img 
        src={game.image} 
        alt={game.title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />

      {/* Badges */}
      <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
        {game.isHot && (
          <span className="bg-[#c8102e] text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider red-glow">HOT</span>
        )}
        {game.isNew && (
          <span className="bg-white text-black text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">NEW</span>
        )}
      </div>

      {/* Play Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
        <div className="w-14 h-14 bg-[#c8102e] rounded-full flex items-center justify-center text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform delay-75 shadow-lg">
          <Play className="w-6 h-6 fill-white ml-1" />
        </div>
        <h4 className="text-white font-black text-lg mb-1 translate-y-4 group-hover:translate-y-0 transition-transform delay-100">{game.title}</h4>
        <p className="text-[#c8102e] text-[10px] font-black uppercase tracking-widest mb-4 translate-y-4 group-hover:translate-y-0 transition-transform delay-150">{game.provider}</p>
        
        <div className="grid grid-cols-2 gap-3 w-full translate-y-4 group-hover:translate-y-0 transition-transform delay-200">
          <div className="bg-white/5 rounded-lg py-2 px-1">
            <p className="text-[8px] text-slate-500 uppercase font-black">RTP</p>
            <p className="text-xs font-bold text-white">{game.rtp}</p>
          </div>
          <div className="bg-white/5 rounded-lg py-2 px-1">
            <p className="text-[8px] text-slate-500 uppercase font-black">MAX WIN</p>
            <p className="text-xs font-bold text-[#c8102e]">{game.maxWin}</p>
          </div>
        </div>
      </div>

      {/* Bottom Info (Static) */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent group-hover:opacity-0 transition-opacity">
        <div className="flex items-center justify-between">
          <div className="max-w-[70%]">
             <h4 className="text-white text-xs font-bold truncate">{game.title}</h4>
             <p className="text-slate-500 text-[9px] font-bold uppercase truncate">{game.provider}</p>
          </div>
          {game.players && (
            <div className="flex items-center gap-1 text-[#c8102e]">
              <Users className="w-3 h-3" />
              <span className="text-[9px] font-black">{(game.players / 1000).toFixed(1)}K</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameCard;
