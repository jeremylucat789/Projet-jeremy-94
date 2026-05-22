export type TabId = 'dashboard' | 'setup' | 'retro' | 'stream';

export interface GamingVictory {
  id: string;
  gameTitle: string;
  victoryTitle: string;
  date: string;
  description: string;
  difficulty: 'Facile' | 'Normal' | 'Difficile' | 'Extrême' | 'Légendaire';
  isCustom?: boolean;
}

export interface PCComponent {
  name: string;
  price: number;
  specs: string;
}

export interface SetupState {
  cpu: PCComponent;
  gpu: PCComponent;
  ram: PCComponent;
  caseColor: string;
  keyboardStyle: string;
  ambientBrightness: number;
}

export interface Message {
  sender: string;
  text: string;
  role?: 'user' | 'model'; // matching gemini roles or custom
  timestamp: string;
  avatarColor: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
