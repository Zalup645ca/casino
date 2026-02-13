
export interface Game {
  id: string;
  title: string;
  category: 'Slots' | 'Live' | 'Originals' | 'Table' | 'MiniGames';
  image: string;
  provider: string;
  rtp: string;
  volatility: 'Low' | 'Medium' | 'High' | 'Extreme';
  maxWin: string;
  isHot?: boolean;
  isNew?: boolean;
  players?: number;
  themeColor?: string;
  videoUrl?: string; // For Live Casino embeds
  gameType?: 'slot' | 'live' | 'roulette' | 'crash';
}

export interface SidebarItem {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}
