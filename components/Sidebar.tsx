
import React from 'react';
import { 
  Home, 
  Gamepad2, 
  Dices, 
  Trophy, 
  Gift, 
  BarChart3, 
  Wallet, 
  Settings, 
  LifeBuoy,
  Tv2,
  TrendingUp,
  Target
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { icon: <Home className="w-5 h-5" />, label: 'Home', active: true },
    { icon: <Gamepad2 className="w-5 h-5" />, label: 'Slots' },
    { icon: <Tv2 className="w-5 h-5" />, label: 'Live Casino' },
    { icon: <Target className="w-5 h-5" />, label: 'Table Games' },
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Vortex Crash' },
    { icon: <Dices className="w-5 h-5" />, label: 'Originals' },
    { icon: <Trophy className="w-5 h-5" />, label: 'Tournaments' },
    { icon: <Gift className="w-5 h-5" />, label: 'Promotions' },
  ];

  const bottomItems = [
    { icon: <BarChart3 className="w-5 h-5" />, label: 'VIP Club' },
    { icon: <Wallet className="w-5 h-5" />, label: 'Wallet' },
    { icon: <LifeBuoy className="w-5 h-5" />, label: 'Support' },
    { icon: <Settings className="w-5 h-5" />, label: 'Settings' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 fixed left-0 top-16 bottom-0 bg-[#050505] border-r border-white/5 py-6 px-4 z-40">
      <div className="space-y-1 mb-8">
        {menuItems.map((item, idx) => (
          <button 
            key={idx} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-sm ${
              item.active 
              ? 'bg-[#c8102e]/10 text-[#c8102e] border-l-4 border-[#c8102e]' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-auto space-y-1">
        <div className="px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">My Account</div>
        {bottomItems.map((item, idx) => (
          <button 
            key={idx} 
            className="w-full flex items-center gap-3 px-4 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all text-sm"
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
