import { useState } from 'react';
import { Gamepad2, LayoutDashboard, Cpu, BookOpen, Tv2, Trophy, Bot, Sparkles, Heart } from 'lucide-react';

import GamerSetup from './components/GamerSetup';
import RetroArcade from './components/RetroArcade';
import StreamerZone from './components/StreamerZone';
import VictoryHall from './components/VictoryHall';
import AIGamingCompanion from './components/AIGamingCompanion';

type TabType = 'dashboard' | 'setup' | 'retro' | 'stream' | 'victories' | 'ai';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 selection:bg-pink-500 selection:text-white antialiased font-sans pb-16">
      
      {/* Barre de navigation supérieure (Neon Cyberpunk Header) */}
      <header className="sticky top-0 z-50 bg-[#070b13]/90 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo / Brand */}
          <div 
            onClick={() => setActiveTab('dashboard')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-500 p-px shadow-[0_0_15px_rgba(236,72,153,0.3)] group-hover:shadow-[0_0_25px_rgba(236,72,153,0.65)] transition-all">
              <div className="w-full h-full rounded-[11px] bg-[#070b13] flex items-center justify-center">
                <Gamepad2 className="w-5.5 h-5.5 text-pink-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-black uppercase tracking-widest bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent font-sans">
                Pixel Passion
              </span>
              <span className="text-[10px] font-mono text-indigo-400 tracking-wider font-medium leading-none">Gaming Hub</span>
            </div>
          </div>

          {/* Onglets Défilants / Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-950/40 p-1.5 rounded-xl border border-slate-800/60 font-medium">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-3.5 py-1.5 rounded-lg text-xs tracking-wider uppercase font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'dashboard' 
                  ? 'bg-gradient-to-r from-pink-500 to-indigo-600 text-white shadow' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Hub</span>
            </button>

            <button
              onClick={() => setActiveTab('setup')}
              className={`px-3.5 py-1.5 rounded-lg text-xs tracking-wider uppercase font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'setup' 
                  ? 'bg-gradient-to-r from-pink-500 to-indigo-600 text-white shadow' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Setup RGB</span>
            </button>

            <button
              onClick={() => setActiveTab('retro')}
              className={`px-3.5 py-1.5 rounded-lg text-xs tracking-wider uppercase font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'retro' 
                  ? 'bg-gradient-to-r from-pink-500 to-indigo-600 text-white shadow' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Arcade</span>
            </button>

            <button
              onClick={() => setActiveTab('stream')}
              className={`px-3.5 py-1.5 rounded-lg text-xs tracking-wider uppercase font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'stream' 
                  ? 'bg-gradient-to-r from-pink-500 to-indigo-600 text-white shadow' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <Tv2 className="w-4 h-4" />
              <span>Streaming</span>
            </button>

            <button
              onClick={() => setActiveTab('victories')}
              className={`px-3.5 py-1.5 rounded-lg text-xs tracking-wider uppercase font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'victories' 
                  ? 'bg-gradient-to-r from-pink-500 to-indigo-600 text-white shadow' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Palmarès</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`px-3.5 py-1.5 rounded-lg text-xs tracking-wider uppercase font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'ai' 
                  ? 'bg-[#1e152a] text-purple-300 border border-purple-800/60 shadow-[0_0_12px_rgba(168,85,247,0.15)] animate-pulse' 
                  : 'text-purple-400 hover:text-purple-300 hover:bg-purple-950/20'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>IA Companion</span>
            </button>
          </nav>

          {/* Petite pilule d'action droite */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-slate-400 tracking-wider uppercase bg-slate-950/50 hover:bg-slate-900/40 border border-slate-800/80 px-2.5 py-1 rounded-md">
              <Sparkles className="w-3.5 h-3.5 text-pink-400 select-none animate-spin delay-1000" />
              <span>Ver. 1.8.0-Alpha</span>
            </span>
            <button
              onClick={() => setActiveTab('ai')}
              className="md:hidden p-2 rounded-xl bg-purple-950/40 border border-purple-800 text-purple-400 cursor-pointer hover:bg-purple-900/40 transition-colors"
              title="Discuter avec l'IA"
            >
              <Bot className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation mobile réactive */}
        <div className="md:hidden flex items-center justify-around bg-slate-950 border-t border-slate-800/60 py-2 px-1 text-[10px] tracking-tight text-center font-bold">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'dashboard' ? 'text-pink-400' : 'text-slate-400'}`}
          >
            <LayoutDashboard className="w-4.5 h-4.5" />
            <span>Hub</span>
          </button>
          <button 
            onClick={() => setActiveTab('setup')} 
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'setup' ? 'text-pink-400' : 'text-slate-400'}`}
          >
            <Cpu className="w-4.5 h-4.5" />
            <span>Setup</span>
          </button>
          <button 
            onClick={() => setActiveTab('retro')} 
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'retro' ? 'text-pink-400' : 'text-slate-400'}`}
          >
            <BookOpen className="w-4.5 h-4.5" />
            <span>Arcade</span>
          </button>
          <button 
            onClick={() => setActiveTab('stream')} 
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'stream' ? 'text-pink-400' : 'text-slate-400'}`}
          >
            <Tv2 className="w-4.5 h-4.5" />
            <span>Stream</span>
          </button>
          <button 
            onClick={() => setActiveTab('victories')} 
            className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${activeTab === 'victories' ? 'text-pink-400' : 'text-slate-400'}`}
          >
            <Trophy className="w-4.5 h-4.5" />
            <span>Victoires</span>
          </button>
        </div>
      </header>

      {/* Hero Banner / Introduction */}
      <div className="relative bg-[#090e1a] py-14 overflow-hidden border-b border-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_85%,rgba(236,72,153,0.05),transparent_40%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-slate-950/60 border border-indigo-500/20 px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold text-indigo-300 font-mono tracking-wider uppercase mb-5 animate-fade-in">
            <Sparkles className="w-4 h-4 text-pink-500 shrink-0" />
            <span>Mon Sanctuaire Univers Jeux Vidéo</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase text-white tracking-tighter leading-none font-sans drop-shadow max-w-4xl">
            L'univers du <span className="bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Gaming</span> comme absolu
          </h1>
          
          <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl font-normal leading-relaxed">
            Explorateur du pixel rétro, architecte de configurations de combat en néon RGB, streamer de sessions immersives et conquérant des boss les plus retors. Bienvenue dans ma passion.
          </p>
        </div>
      </div>

      {/* Contenu principal de l'application */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* TAB 1: DASHBOARD PRINCIPAL */}
        {activeTab === 'dashboard' && (
          <div className="flex flex-col gap-10">
            {/* Titre Dashboard */}
            <div>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">Le Poste de Commande</h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">Clique sur les cartes interactives pour explorer en profondeur chaque facette du sanctuaire.</p>
            </div>

            {/* Grille principale avec les 4 images fournies par l'utilisateur */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Carte 1 : RGB PC Setup */}
              <div 
                onClick={() => setActiveTab('setup')}
                className="group flex flex-col bg-slate-900/45 border border-slate-850 hover:border-indigo-500/50 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-[0_8px_30px_rgb(99,102,241,0.08)] transition-all flex-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="https://res.cloudinary.com/dvskgpr0q/image/upload/v1779442403/Gamer_RGB_setup_ncxobp.png" 
                    alt="RGB Gamer Setup Card" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />
                </div>
                <div className="p-5 flex flex-col justify-between grow">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-pink-400 uppercase tracking-widest block">Matériel & Éclairage</span>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-indigo-400 mt-1 transition-colors">Mon Setup Gamer</h3>
                    <p className="text-slate-400 text-[11px] font-normal leading-relaxed mt-1.5 grow">
                      Explore ma station de combat RGB, configure ton PC de rêve et évalue son score d'images par seconde en temps réel !
                    </p>
                  </div>
                  <span className="text-[10px] text-indigo-400 hover:underline inline-block font-mono font-bold mt-4 uppercase">Configuration active ▶</span>
                </div>
              </div>

              {/* Carte 2 : Arcade rétro */}
              <div 
                onClick={() => setActiveTab('retro')}
                className="group flex flex-col bg-slate-900/45 border border-slate-850 hover:border-emerald-500/50 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-[0_8px_30px_rgb(16,185,129,0.08)] transition-all flex-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="https://res.cloudinary.com/dvskgpr0q/image/upload/v1779442406/Arcade_r_tro_oudeto.png" 
                    alt="Cabinet Arcade Card" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />
                </div>
                <div className="p-5 flex flex-col justify-between grow">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">Nostalgie & Pixels</span>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-400 mt-1 transition-colors">Cabinet Rétro</h3>
                    <p className="text-slate-400 text-[11px] font-normal leading-relaxed mt-1.5 grow">
                      Redécouvre la magie des joysticks d'arcade authentiques, joue à notre mini-jeu d'esquive spatial et relève notre quiz d'histoire rétro !
                    </p>
                  </div>
                  <span className="text-[10px] text-emerald-400 hover:underline inline-block font-mono font-bold mt-4 uppercase">Allumer la borne ▶</span>
                </div>
              </div>

              {/* Carte 3 : Twitch & Streaming */}
              <div 
                onClick={() => setActiveTab('stream')}
                className="group flex flex-col bg-slate-900/45 border border-slate-850 hover:border-pink-500/50 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-[0_8px_30px_rgb(236,72,153,0.08)] transition-all flex-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="https://res.cloudinary.com/dvskgpr0q/image/upload/v1779442405/Streamer_Twitch_rk3yeh.png" 
                    alt="Twitch Streamer Card" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />
                </div>
                <div className="p-5 flex flex-col justify-between grow">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-pink-400 uppercase tracking-widest block">Partage & Communautaire</span>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-pink-400 mt-1 transition-colors">Twitch & Partage</h3>
                    <p className="text-slate-400 text-[11px] font-normal leading-relaxed mt-1.5 grow">
                      Immersion live dans le studio du streamer. Interagis avec notre chat en direct réactif, déclenche des alertes sons et pilote le studio !
                    </p>
                  </div>
                  <span className="text-[10px] text-pink-400 hover:underline inline-block font-mono font-bold mt-4 uppercase">Entrer dans le chat ▶</span>
                </div>
              </div>

              {/* Carte 4 : Victoire Console */}
              <div 
                onClick={() => setActiveTab('victories')}
                className="group flex flex-col bg-slate-900/45 border border-slate-850 hover:border-violet-500/50 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-[0_8px_30px_rgb(139,92,246,0.08)] transition-all flex-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="https://res.cloudinary.com/dvskgpr0q/image/upload/v1779442406/Victoire_console_jnbo1e.png" 
                    alt="Esport Victory Console Card" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />
                </div>
                <div className="p-5 flex flex-col justify-between grow">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-violet-400 uppercase tracking-widest block">E-sport & Gloire</span>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-purple-400 mt-1 transition-colors">Salle des Trophées</h3>
                    <p className="text-slate-400 text-[11px] font-normal leading-relaxed mt-1.5 grow">
                      Admire nos exploits accomplis, grave tes propres victoires dans le marbre numérique et complète ta collection de trophées d'élite !
                    </p>
                  </div>
                  <span className="text-[10px] text-violet-400 hover:underline inline-block font-mono font-bold mt-4 uppercase">Voir les trophées ▶</span>
                </div>
              </div>

            </div>

            {/* Split Layout : Description de la passion & AI Companion Direct */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-4">
              {/* Descriptif détaillé de la Passion */}
              <div className="lg:col-span-6 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 flex flex-col gap-4">
                <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <Gamepad2 className="text-pink-500 w-5 h-5 shrink-0" />
                  <span>Culte du Pixel : Du Rétro à l'Esport</span>
                </h3>
                <div className="space-y-4.5 text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
                  <p>
                    Les jeux vidéo ne sont pas qu’un simple divertissement : c'est un carrefour artistique total où se croisent programmation, composition musicale orchestrale, conception artistique et adrénaline compétitive pure.
                  </p>
                  <p>
                    Qu'il s'agisse de restaurer religieusement une borne d'arcade rétro pour ressentir la rugosité du microswitch, de calibrer l'éclairage de son setup au nanomètre près pour maximiser le focus lors d'un tournoi compétitif, ou d'échanger en streaming avec une communauté bienveillante, chaque aspect de cette passion façonne un mode de vie créatif.
                  </p>
                  <p className="text-indigo-400 font-mono text-xs font-bold bg-[#141d31] p-3.5 rounded-xl border border-indigo-900/30">
                    💡 Astuce du Hub : Tu as une question sur l'un de ces domaines ? Utilise notre onglet Pixel Companion AI propulsé par Gemini pour tailler une bavette technologique et obtenir des quiz sur commande !
                  </p>
                </div>
              </div>

              {/* Accès rapide direct de l'AI Gaming Companion */}
              <div className="lg:col-span-6">
                <AIGamingCompanion />
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: SETUP ZONE */}
        {activeTab === 'setup' && (
          <div className="space-y-6">
            <div className="pb-2 border-b border-slate-900">
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                <Cpu className="w-6 h-6 text-pink-500 shrink-0" />
                <span>Espace Setup & Configuration</span>
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">Gère la puissance mécanique et l'ambiance lumineuse du sanctuaire.</p>
            </div>
            <GamerSetup />
          </div>
        )}

        {/* TAB 3: RETRO ZONE */}
        {activeTab === 'retro' && (
          <div className="space-y-6">
            <div className="pb-2 border-b border-slate-900">
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-emerald-500 shrink-0" />
                <span>Espace Rétrogaming & Cabinets d'Arcade</span>
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">Fais revivre l'époque dorée des bornes vintage et teste tes réflexes 8-bit.</p>
            </div>
            <RetroArcade />
          </div>
        )}

        {/* TAB 4: STREAMING ZONE */}
        {activeTab === 'stream' && (
          <div className="space-y-6">
            <div className="pb-2 border-b border-slate-900">
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                <Tv2 className="w-6 h-6 text-pink-500 shrink-0" />
                <span>Espace Live Discord & Streaming Twitch</span>
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">Interagis avec l'interface d'animation live et anime un chat communautaire.</p>
            </div>
            <StreamerZone />
          </div>
        )}

        {/* TAB 5: PALMARES ZONE */}
        {activeTab === 'victories' && (
          <div className="space-y-6">
            <div className="pb-2 border-b border-slate-900">
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-500 shrink-0" />
                <span>Le Temple des Victoires & Trophées</span>
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">La liste de nos moments de gloire, des boss terrassés et des défis validés.</p>
            </div>
            <VictoryHall />
          </div>
        )}

        {/* TAB 6: AI COMPANION ZONE */}
        {activeTab === 'ai' && (
          <div className="space-y-6">
            <div className="pb-2 border-b border-slate-900">
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                <Bot className="w-6 h-6 text-purple-500 shrink-0" />
                <span>Pixel Companion IA</span>
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">Ton allié ultime pour critiquer ton setup, te recommander des perles rares ou te proposer des défis de boss absurdes.</p>
            </div>
            <div className="max-w-4xl mx-auto">
              <AIGamingCompanion />
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-18 pt-8 border-t border-slate-800/60 text-center text-slate-500 text-xs flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© 2026 Pixel Passion. Développé avec amour pour la culture vidéoludique.</p>
        <div className="flex items-center gap-1">
          <span>Soutenu par tous les passionnés de</span>
          <Heart className="w-4 h-4 text-rose-500 fill-current ml-0.5" />
          <span>gaming</span>
        </div>
      </footer>

    </div>
  );
}
