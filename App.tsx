
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import GameGrid from './components/GameGrid';
import CryptoTicker from './components/CryptoTicker';
import Footer from './components/Footer';
import AuthModals from './components/AuthModals';
import GameModal from './components/GameModal';
import { Game } from './types';
import { TrendingUp, Award, Zap, Shield, Gamepad2, Wallet, Trophy, User } from 'lucide-react';

const App: React.FC = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authType, setAuthType] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [balance, setBalance] = useState(1000);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-6');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-6');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLoginClick = () => {
    setAuthType('login');
    setIsAuthOpen(true);
  };

  const handleRegisterClick = () => {
    setAuthType('register');
    setIsAuthOpen(true);
  };

  const handleGameSelect = (game: Game) => {
    if (!user) {
      handleLoginClick();
      return;
    }
    setSelectedGame(game);
  };

  return (
    <div className="min-h-screen selection:bg-[#c8102e]/30 selection:text-white flex flex-col">
      <Navbar 
        onLogin={handleLoginClick} 
        onRegister={handleRegisterClick} 
        user={user} 
        balance={balance}
      />
      
      <div className="flex flex-1 pt-16">
        <Sidebar />
        
        <main className="flex-1 lg:ml-64 px-4 md:px-8 py-8 max-w-[1920px] mx-auto w-full">
          <div className="reveal">
            <Hero onPlayNow={() => handleRegisterClick()} />
          </div>

          {/* Quick Stats Bar */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16 reveal">
            {[
              { icon: <TrendingUp className="text-[#c8102e]" />, label: 'LIVE WAGERS', val: '$4,281,902' },
              { icon: <Award className="text-white" />, label: 'BIGGEST WIN TODAY', val: '$92,041' },
              { icon: <Zap className="text-[#c8102e]" />, label: 'INSTANT PAYOUTS', val: '2.4 SEC AVG' },
              { icon: <Shield className="text-white" />, label: 'REGISTERED USERS', val: '2.8M+' }
            ].map((stat, i) => (
              <div key={i} className="glass-panel p-6 rounded-3xl border border-white/5 flex items-center gap-4 hover:border-[#c8102e]/30 transition-all cursor-default">
                <div className="p-3 bg-white/5 rounded-2xl">{stat.icon}</div>
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-lg font-black text-white">{stat.val}</p>
                </div>
              </div>
            ))}
          </section>

          <div className="reveal">
            <GameGrid onGameClick={handleGameSelect} />
          </div>

          {/* Bonus CTA */}
          {!user && (
            <section className="my-24 reveal">
              <div className="relative rounded-[3rem] overflow-hidden bg-black border border-white/10 group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#c8102e]/20 to-transparent"></div>
                <div className="relative z-10 p-10 md:p-20 flex flex-col md:flex-row items-center justify-between gap-10">
                  <div className="text-center md:text-left">
                    <h2 className="text-4xl md:text-6xl font-black font-heading leading-none mb-6 tracking-tighter">
                      JOIN THE <span className="text-[#c8102e]">VORTEX</span><br />VIP EXPERIENCE
                    </h2>
                    <p className="text-slate-400 text-lg max-w-lg mb-8 font-medium">
                      Unlock higher rakeback, specialized bonuses, and a personal VIP manager today.
                    </p>
                    <button 
                      onClick={handleRegisterClick}
                      className="px-10 py-4 bg-white text-black font-black rounded-2xl hover:bg-[#c8102e] hover:text-white hover:red-glow transition-all transform hover:scale-105"
                    >
                      UPGRADE TO VIP
                    </button>
                  </div>
                  <div className="hidden lg:block w-72 h-72 bg-gradient-to-br from-[#c8102e] to-black rounded-full blur-[100px] absolute right-[10%] top-[-20%] group-hover:scale-150 transition-transform duration-1000"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=400" 
                    className="w-64 h-64 object-cover rounded-[3rem] border-4 border-white/10 rotate-3 group-hover:rotate-0 transition-all"
                    alt="VIP"
                  />
                </div>
              </div>
            </section>
          )}

          <div className="reveal">
            <CryptoTicker />
          </div>
          
          <Footer />
        </main>
      </div>

      {/* Auth Modal */}
      <AuthModals 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        type={authType} 
        onAuthSuccess={(username) => setUser({ username })}
      />

      {/* Game Modal */}
      <GameModal 
        game={selectedGame} 
        isOpen={!!selectedGame} 
        onClose={() => setSelectedGame(null)} 
        balance={balance}
        setBalance={setBalance}
      />

      {/* Mobile Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0a0a0a] border-t border-white/5 backdrop-blur-xl flex items-center justify-around z-50">
        <button className="flex flex-col items-center gap-1 text-[#c8102e]">
          <TrendingUp className="w-5 h-5" />
          <span className="text-[8px] font-black uppercase">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <Gamepad2 className="w-5 h-5" />
          <span className="text-[8px] font-black uppercase">Casino</span>
        </button>
        <button className="w-12 h-12 bg-[#c8102e] rounded-2xl flex items-center justify-center -translate-y-4 border-4 border-[#0a0a0a] red-glow">
          <Wallet className="w-6 h-6 text-white" />
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <Trophy className="w-5 h-5" />
          <span className="text-[8px] font-black uppercase">VIP</span>
        </button>
        <button onClick={handleLoginClick} className="flex flex-col items-center gap-1 text-slate-500">
          <User className="w-5 h-5" />
          <span className="text-[8px] font-black uppercase">Account</span>
        </button>
      </div>
    </div>
  );
};

export default App;
