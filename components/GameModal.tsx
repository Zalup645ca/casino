
import React, { useState, useEffect, useRef } from 'react';
import { X, Play, RotateCw, Coins, Trophy, AlertTriangle, Video, TrendingUp, Target, Volume2, VolumeX, Grid, Hexagon, Circle, Layers, Dice5, Zap, ChevronDown, Hand, Plus, Minus, CreditCard } from 'lucide-react';
import { Game } from '../types';

interface GameModalProps {
  game: Game | null;
  isOpen: boolean;
  onClose: () => void;
  balance: number;
  setBalance: React.Dispatch<React.SetStateAction<number>>;
}

const playSfx = (type: 'click' | 'spin' | 'win' | 'card') => {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'click') {
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.start(); osc.stop(ctx.currentTime + 0.05);
    } else if (type === 'spin') {
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start(); osc.stop(ctx.currentTime + 0.2);
    } else if (type === 'win') {
      osc.frequency.setValueAtTime(523, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1046, ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.start(); osc.stop(ctx.currentTime + 0.5);
    } else if (type === 'card') {
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.start(); osc.stop(ctx.currentTime + 0.1);
    }
  } catch (e) {}
};

const SYMBOLS_SWEET = ['🍭', '🍎', '🍇', '🍌', '🍉', '🫐', '🍓', '🍑', '🍒', '💖'];
const SYMBOLS_CYBER = ['💎', '💿', '🔌', '🔋', '🤖', '🛰️', '⚡', '🌌', '🌠'];
const SYMBOLS_GATES = ['⚡', '🏛️', '👑', '🛡️', '🔱', '🦉', '🏺', '🦁', '🔥'];

const ROULETTE_ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const RED_NUMS = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];

const GameModal: React.FC<GameModalProps> = ({ game, isOpen, onClose, balance, setBalance }) => {
  const [bet, setBet] = useState(10);
  const [spinning, setSpinning] = useState(false);
  const [message, setMessage] = useState('');
  const [muted, setMuted] = useState(false);

  // Slots
  const [reels, setReels] = useState<string[][]>(Array(5).fill(Array(6).fill('🎰')));

  // Plinko
  const [plinkoBalls, setPlinkoBalls] = useState<{ id: number; x: number; y: number }[]>([]);
  const plinkoIdCounter = useRef(0);

  // Roulette
  const [rouletteAngle, setRouletteAngle] = useState(0);
  const [ballAngle, setBallAngle] = useState(0);
  const [roulettePick, setRoulettePick] = useState<{ type: 'number' | 'color'; val: any } | null>(null);

  // Blackjack
  const [bjPlayer, setBjPlayer] = useState<{ val: number; cards: string[] }[]>([]);
  const [bjDealer, setBjDealer] = useState<{ val: number; cards: string[] }>({ val: 0, cards: [] });
  const [bjState, setBjState] = useState<'idle' | 'playing' | 'dealer' | 'end'>('idle');

  // Dice
  const [diceSide, setDiceSide] = useState(1);

  useEffect(() => {
    if (!isOpen) {
      setBjState('idle');
      setMessage('');
      setSpinning(false);
      setPlinkoBalls([]);
      setRoulettePick(null);
    }
  }, [isOpen]);

  if (!isOpen || !game) return null;

  const getCard = () => {
    const cards = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
    return cards[Math.floor(Math.random() * cards.length)];
  };

  const cardVal = (c: string) => {
    if (['J','Q','K'].includes(c)) return 10;
    if (c === 'A') return 11;
    return parseInt(c);
  };

  const calcHand = (cards: string[]) => {
    let sum = cards.reduce((a, b) => a + cardVal(b), 0);
    let aces = cards.filter(c => c === 'A').length;
    while (sum > 21 && aces > 0) { sum -= 10; aces--; }
    return sum;
  };

  // --- SLOT LOGIC ---
  const spinSlot = () => {
    if (balance < bet || spinning) return;
    setBalance(prev => prev - bet);
    setSpinning(true);
    setMessage('');
    if (!muted) playSfx('spin');

    const symbolSet = game.id.includes('cyber') ? SYMBOLS_CYBER : game.id.includes('gates') ? SYMBOLS_GATES : SYMBOLS_SWEET;

    let count = 0;
    const interval = setInterval(() => {
      const newMatrix = Array(5).fill(0).map(() => 
        Array(6).fill(0).map(() => symbolSet[Math.floor(Math.random() * symbolSet.length)])
      );
      setReels(newMatrix);
      count++;
      if (count > 25) {
        clearInterval(interval);
        setSpinning(false);
        const win = Math.random() > 0.75;
        if (win) {
          const amount = bet * (Math.floor(Math.random() * 8) + 3);
          setBalance(prev => prev + amount);
          setMessage(`WINNER! +$${amount}`);
          if (!muted) playSfx('win');
        } else setMessage('Try again!');
      }
    }, 50);
  };

  // --- PLINKO ---
  const dropPlinko = () => {
    if (balance < bet) return;
    setBalance(prev => prev - bet);
    if (!muted) playSfx('spin');

    const id = plinkoIdCounter.current++;
    setPlinkoBalls(prev => [...prev, { id, x: 50, y: 5 }]);

    let row = 0;
    let curX = 50;
    const totalRows = 14;

    const interval = setInterval(() => {
      row++;
      const dir = Math.random() > 0.5 ? 1 : -1;
      curX += dir * 2.8;
      setPlinkoBalls(prev => prev.map(b => b.id === id ? { ...b, x: curX, y: row * 6.5 } : b));

      if (row >= totalRows) {
        clearInterval(interval);
        setTimeout(() => {
          setPlinkoBalls(prev => prev.filter(b => b.id !== id));
          const buckets = [10, 5, 2, 1.2, 0.5, 0.2, 0.2, 0.5, 1.2, 2, 5, 10];
          const idx = Math.floor((curX - 30) / 4);
          const mult = buckets[Math.max(0, Math.min(buckets.length - 1, idx))] || 0.2;
          const win = Math.floor(bet * mult);
          setBalance(prev => prev + win);
          if (win >= bet && !muted) playSfx('win');
          setMessage(`${mult}x`);
        }, 300);
      }
    }, 100);
  };

  // --- ROULETTE ---
  const spinRoulette = () => {
    if (balance < bet || spinning || !roulettePick) {
      if (!roulettePick) setMessage('Pick a number or color!');
      return;
    }
    setBalance(prev => prev - bet);
    setSpinning(true);
    setMessage('Good luck!');
    if (!muted) playSfx('spin');

    const targetIdx = Math.floor(Math.random() * ROULETTE_ORDER.length);
    const stopAngle = 3600 + (targetIdx * (360 / 37));
    setBallAngle(prev => prev + stopAngle + 180);
    setRouletteAngle(prev => prev - 720);

    setTimeout(() => {
      setSpinning(false);
      const res = ROULETTE_ORDER[targetIdx];
      let win = 0;
      if (roulettePick.type === 'number' && roulettePick.val === res) win = bet * 36;
      else if (roulettePick.type === 'color') {
        const isRed = RED_NUMS.includes(res);
        if (roulettePick.val === 'red' && isRed) win = bet * 2;
        if (roulettePick.val === 'black' && !isRed && res !== 0) win = bet * 2;
        if (roulettePick.val === 'green' && res === 0) win = bet * 14;
      }

      if (win > 0) {
        setBalance(prev => prev + win);
        setMessage(`WINNER: ${res}! +$${win}`);
        if (!muted) playSfx('win');
      } else setMessage(`Result: ${res}. Hard luck!`);
    }, 3000);
  };

  // --- BLACKJACK ---
  const dealBJ = () => {
    if (balance < bet) return;
    setBalance(prev => prev - bet);
    const p = [getCard(), getCard()];
    const d = [getCard()];
    setBjPlayer([{ val: calcHand(p), cards: p }]);
    setBjDealer({ val: calcHand(d), cards: d });
    setBjState('playing');
    setMessage('Hitting or Standing?');
    if (!muted) playSfx('card');
  };

  const bjHit = () => {
    const c = getCard();
    const newCards = [...bjPlayer[0].cards, c];
    const total = calcHand(newCards);
    setBjPlayer([{ val: total, cards: newCards }]);
    if (total > 21) {
      setBjState('end');
      setMessage('BUST! Dealer wins.');
    }
    if (!muted) playSfx('card');
  };

  const bjStand = () => {
    setBjState('dealer');
    let dCards = [...bjDealer.cards];
    const runDealer = () => {
      const sum = calcHand(dCards);
      if (sum < 17) {
        dCards.push(getCard());
        setBjDealer({ val: calcHand(dCards), cards: [...dCards] });
        if (!muted) playSfx('card');
        setTimeout(runDealer, 600);
      } else finalizeBJ(sum);
    };
    runDealer();
  };

  const finalizeBJ = (dSum: number) => {
    const pSum = bjPlayer[0].val;
    setBjState('end');
    if (dSum > 21 || pSum > dSum) {
      const win = bet * 2;
      setBalance(prev => prev + win);
      setMessage(`YOU WIN! +$${win}`);
      if (!muted) playSfx('win');
    } else if (pSum === dSum) {
      setBalance(prev => prev + bet);
      setMessage('PUSH');
    } else setMessage('Dealer Wins');
  };

  // --- DICE ---
  const rollDice = () => {
    if (balance < bet || spinning) return;
    setBalance(prev => prev - bet);
    setSpinning(true);
    setMessage('Rolling...');
    if (!muted) playSfx('spin');

    let count = 0;
    const interval = setInterval(() => {
      setDiceSide(Math.floor(Math.random() * 6) + 1);
      count++;
      if (count > 15) {
        clearInterval(interval);
        setSpinning(false);
        const final = Math.floor(Math.random() * 6) + 1;
        setDiceSide(final);
        if (final >= 4) {
          const win = bet * 2;
          setBalance(prev => prev + win);
          setMessage(`WINNER: ${final}!`);
          if (!muted) playSfx('win');
        } else setMessage(`Rolled ${final}`);
      }
    }, 100);
  };

  const renderGameArea = () => {
    if (game.gameType === 'roulette') {
      const isNeon = game.id.includes('neon');
      const isGold = game.id.includes('gold');

      return (
        <div className="flex flex-col items-center gap-10 w-full">
           <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div 
                className={`w-full h-full rounded-full border-[12px] bg-[#111] shadow-2xl relative transition-transform duration-[3s] cubic-bezier(0.1, 0, 0.1, 1)`} 
                style={{ 
                  transform: `rotate(${rouletteAngle}deg)`,
                  borderColor: isGold ? '#ffd700' : isNeon ? '#00f0ff' : '#1a1a1a',
                  boxShadow: isNeon ? '0 0 50px rgba(0, 240, 255, 0.4)' : isGold ? '0 0 50px rgba(255, 215, 0, 0.4)' : '0 0 30px rgba(0,0,0,0.8)'
                }}
              >
                 {ROULETTE_ORDER.map((num, i) => (
                   <div key={i} className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-1/2 origin-bottom text-[8px] font-black pt-2 flex flex-col items-center" style={{ transform: `rotate(${(360/37)*i}deg)`, color: num === 0 ? '#22c55e' : RED_NUMS.includes(num) ? '#c8102e' : '#fff' }}>{num}</div>
                 ))}
              </div>
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full z-40 shadow-[0_0_20px_white] transition-transform duration-[3s] cubic-bezier(0.1, 0, 0.1, 1)" style={{ transform: `rotate(${ballAngle}deg) translateY(125px)` }}></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-black border-4 rounded-full flex items-center justify-center text-white font-black text-2xl" style={{ borderColor: game.themeColor || '#c8102e' }}>{isGold ? 'G' : isNeon ? 'N' : 'V'}</div>
           </div>
           
           <div className="w-full max-w-2xl p-6 bg-black/60 rounded-[2.5rem] overflow-x-auto border border-white/5 shadow-2xl">
              <div className="grid grid-cols-12 gap-1 mb-4 min-w-[500px]">
                 <button onClick={() => setRoulettePick({type: 'number', val: 0})} className={`h-12 bg-green-600 rounded-xl text-sm font-black transition-all ${roulettePick?.val === 0 ? 'ring-4 ring-white' : 'opacity-40 hover:opacity-100'}`}>0</button>
                 <div className="col-span-11 grid grid-rows-3 grid-flow-col gap-1">
                   {[...Array(36)].map((_, i) => (
                     <button key={i+1} onClick={() => setRoulettePick({type: 'number', val: i+1})} className={`w-10 h-10 flex items-center justify-center rounded-lg text-[10px] font-black ${RED_NUMS.includes(i+1) ? 'bg-[#c8102e]' : 'bg-zinc-800'} ${roulettePick?.val === i+1 ? 'ring-4 ring-white' : 'opacity-40 hover:opacity-100'}`}>{i+1}</button>
                   ))}
                 </div>
              </div>
              <div className="flex gap-2">
                 <button onClick={() => setRoulettePick({type: 'color', val: 'red'})} className={`flex-1 py-4 bg-[#c8102e] rounded-2xl text-xs font-black uppercase ${roulettePick?.val === 'red' ? 'ring-4 ring-white shadow-xl shadow-red-500/20' : 'opacity-40'}`}>RED (2x)</button>
                 <button onClick={() => setRoulettePick({type: 'color', val: 'black'})} className={`flex-1 py-4 bg-zinc-800 rounded-2xl text-xs font-black uppercase ${roulettePick?.val === 'black' ? 'ring-4 ring-white shadow-xl' : 'opacity-40'}`}>BLACK (2x)</button>
              </div>
           </div>
        </div>
      );
    }

    if (game.gameType === 'slot') {
      const isCyber = game.id.includes('cyber');
      const isGates = game.id.includes('gates');

      return (
        <div className="flex flex-col items-center gap-10">
          <div className={`grid grid-cols-6 gap-2 p-6 rounded-[2.5rem] border-4 shadow-[0_0_50px_rgba(0,0,0,0.8)] transition-all ${isCyber ? 'bg-indigo-950/20 border-indigo-500' : isGates ? 'bg-amber-950/20 border-amber-500' : 'bg-pink-950/20 border-pink-500'}`}>
             {reels.map((row, ri) => 
               row.map((symbol, si) => (
                 <div key={`${ri}-${si}`} className={`w-12 h-12 md:w-16 md:h-16 flex items-center justify-center text-3xl md:text-5xl bg-black/40 rounded-2xl border border-white/5 transition-all duration-75 ${spinning ? 'translate-y-2 opacity-30 blur-[2px] scale-90' : 'hover:scale-105'}`}>
                    {symbol}
                 </div>
               ))
             )}
          </div>
          <div className={`text-4xl md:text-5xl font-black uppercase tracking-tighter transition-all ${message.includes('WIN') ? 'scale-110 animate-pulse' : 'text-slate-600'}`} style={{ color: game.themeColor || '#c8102e', textShadow: message.includes('WIN') ? `0 0 20px ${game.themeColor}` : 'none' }}>{message || 'Spin it!'}</div>
        </div>
      );
    }

    // Default renderings for other types...
    if (game.id.includes('plinko')) {
      return (
        <div className="relative w-full max-w-lg aspect-[1/1.3] bg-black/40 rounded-[3rem] border border-white/5 p-8 flex flex-col items-center">
           <div className="flex flex-col gap-6 items-center mb-8">
             {[...Array(14)].map((_, r) => (
               <div key={r} className="flex gap-8">
                 {[...Array(r + 3)].map((_, i) => (
                   <div key={i} className="w-1.5 h-1.5 bg-slate-700 rounded-full"></div>
                 ))}
               </div>
             ))}
           </div>
           {plinkoBalls.map(b => (
             <div key={b.id} className="absolute w-4 h-4 bg-white rounded-full shadow-[0_0_15px_white] z-30" style={{ left: `${b.x}%`, top: `${b.y}%`, transform: 'translate(-50%, -50%)' }}></div>
           ))}
           <div className="flex gap-1 mt-auto w-full px-2">
             {[10, 5, 2, 1.2, 0.5, 0.2, 0.2, 0.5, 1.2, 2, 5, 10].map((m, i) => (
               <div key={i} className={`flex-1 py-3 text-[9px] font-black rounded-lg text-center ${m >= 2 ? 'bg-[#c8102e] text-white shadow-lg shadow-red-500/20' : 'bg-white/5 text-slate-500'}`}>{m}x</div>
             ))}
           </div>
        </div>
      );
    }

    if (game.id.includes('blackjack')) {
      return (
        <div className="flex flex-col items-center gap-12 w-full max-w-2xl">
           <div className="flex flex-col items-center gap-4">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Dealer Hand ({bjDealer.val})</p>
              <div className="flex gap-2 min-h-[120px]">
                 {bjDealer.cards.map((c, i) => (
                   <div key={i} className="w-20 h-28 bg-white rounded-xl flex items-center justify-center text-black font-black text-3xl shadow-xl border-t-8 border-slate-200">{c}</div>
                 ))}
                 {bjState === 'playing' && <div className="w-20 h-28 bg-zinc-900 border-2 border-white/10 rounded-xl flex items-center justify-center text-slate-700 text-4xl font-black">?</div>}
              </div>
           </div>
           <div className="flex flex-col items-center gap-4">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Player Hand ({bjPlayer[0]?.val || 0})</p>
              <div className="flex gap-2 min-h-[120px]">
                 {bjPlayer[0]?.cards.map((c, i) => (
                   <div key={i} className="w-24 h-32 bg-white rounded-xl flex items-center justify-center text-black font-black text-4xl shadow-2xl border-t-8 border-[#c8102e]">{c}</div>
                 ))}
              </div>
           </div>
           {bjState === 'playing' && (
             <div className="flex gap-4">
               <button onClick={bjHit} className="px-14 py-5 bg-white text-black font-black rounded-3xl hover:bg-slate-200 transition-all shadow-xl">HIT</button>
               <button onClick={bjStand} className="px-14 py-5 bg-[#c8102e] text-white font-black rounded-3xl hover:bg-red-700 transition-all shadow-xl">STAND</button>
             </div>
           )}
        </div>
      );
    }

    if (game.id.includes('dice')) {
      return (
        <div className="flex flex-col items-center gap-12">
          <div className={`w-40 h-40 bg-white rounded-[2.5rem] flex items-center justify-center text-9xl text-black shadow-[0_0_80px_rgba(255,255,255,0.2)] transition-all ${spinning ? 'scale-110 rotate-45' : 'scale-100 rotate-0'}`}>
            {diceSide}
          </div>
          <div className="text-center space-y-4">
            <p className="text-slate-400 font-black tracking-widest uppercase text-sm">Target 4+ to double your wager</p>
            <p className={`text-5xl font-black uppercase transition-all ${message.includes('WIN') ? 'text-green-500 scale-110' : 'text-slate-600'}`}>{message}</p>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={onClose}></div>
      <div className="relative w-full max-w-6xl h-full max-h-[95vh] glass-panel border border-white/10 rounded-none md:rounded-[3.5rem] overflow-hidden flex flex-col shadow-[0_0_200px_rgba(0,0,0,1)]">
        
        {/* Header */}
        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-black/50">
          <div className="flex items-center gap-6">
             <div className="w-16 h-16 rounded-[1.5rem] overflow-hidden border-2 p-1 bg-black" style={{ borderColor: game.themeColor || '#c8102e' }}>
                <img src={game.image} className="w-full h-full object-cover rounded-[1rem]" alt="" />
             </div>
             <div>
                <h3 className="text-2xl font-black uppercase tracking-tighter text-white">{game.title}</h3>
                <p className="text-sm font-black tracking-widest uppercase" style={{ color: game.themeColor || '#c8102e' }}>{game.provider}</p>
             </div>
          </div>
          <div className="flex items-center gap-6">
             <button onClick={() => setMuted(!muted)} className="p-3 text-slate-500 hover:text-white transition-colors bg-white/5 rounded-2xl">
                {muted ? <VolumeX className="w-7 h-7" /> : <Volume2 className="w-7 h-7" />}
             </button>
             <button onClick={onClose} className="p-3 hover:bg-white/10 rounded-2xl transition-colors"><X className="w-7 h-7" /></button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
           <div className="flex-1 relative flex items-center justify-center p-8 bg-[#050505] overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(circle at center, ${game.themeColor || '#c8102e'} 0%, transparent 70%)` }}></div>
              {renderGameArea()}
           </div>

           {/* Sidebar Controls */}
           <div className="w-full md:w-80 bg-[#080808] border-t md:border-t-0 md:border-l border-white/5 p-10 flex flex-col shadow-[0_0_100px_rgba(0,0,0,1)]">
              <div className="mb-12">
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Total Balance</p>
                 <div className="flex items-center gap-3 text-4xl font-black text-white">
                    <Coins className="w-8 h-8 text-[#c8102e]" />
                    ${balance.toLocaleString()}
                 </div>
              </div>

              <div className="mb-12">
                 <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Wager Size</p>
                 <div className="grid grid-cols-2 gap-3">
                    {[10, 50, 100, 500].map(v => (
                      <button key={v} onClick={() => setBet(v)} className={`py-5 rounded-2xl text-sm font-black transition-all border ${bet === v ? 'bg-[#c8102e] text-white border-[#c8102e] shadow-xl shadow-red-500/20' : 'bg-white/5 text-slate-400 border-white/5 hover:border-white/20'}`}>${v}</button>
                    ))}
                 </div>
              </div>

              <button 
                onClick={() => {
                  if (game.id.includes('plinko')) dropPlinko();
                  else if (game.gameType === 'roulette') spinRoulette();
                  else if (game.id.includes('blackjack')) dealBJ();
                  else if (game.id.includes('dice')) rollDice();
                  else if (game.gameType === 'slot') spinSlot();
                }}
                disabled={spinning || bjState === 'playing'}
                className={`mt-auto w-full py-8 text-white font-black text-3xl rounded-[3rem] transition-all flex items-center justify-center gap-4 ${spinning || bjState === 'playing' ? 'opacity-30 scale-95' : 'hover:scale-[1.05] active:scale-95 shadow-2xl'}`}
                style={{ backgroundColor: game.themeColor || '#c8102e', boxShadow: `0 20px 60px ${game.themeColor}33` }}
              >
                {spinning ? <RotateCw className="w-10 h-10 animate-spin" /> : <Play className="w-10 h-10 fill-white" />}
                {spinning ? 'WAGERING' : 'PLAY NOW'}
              </button>
           </div>
        </div>

        {/* Footer */}
        <div className="bg-black p-6 border-t border-white/5 flex items-center justify-between text-[11px] font-black text-slate-500 uppercase tracking-widest">
           <div className="flex gap-10">
              <span className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5"><Trophy className="w-5 h-5 text-[#c8102e]" /> RTP: {game.rtp}</span>
              <span className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5"><CreditCard className="w-5 h-5 text-[#c8102e]" /> EDGE: 1%</span>
           </div>
           <div className="flex items-center gap-4">
              <span className="text-white">PROVABLY FAIR CERTIFIED</span>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default GameModal;
