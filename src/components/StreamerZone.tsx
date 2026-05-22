import { useState, useEffect, useRef, FormEvent } from 'react';
import { Radio, Users, Heart, Share2, MessageSquare, Send, Sparkles, Zap, Shield, Volume2 } from 'lucide-react';

interface SimulatedChat {
  id: string;
  user: string;
  message: string;
  badge?: 'mod' | 'sub' | 'prime';
  color: string;
  time: string;
}

const CHAT_TEMPLATE_MESSAGES = [
  "GG le move !!! Quelle précision incroyable !",
  "Clutch total ! Le replay est obligatoire là !",
  "Quel jeu fantastique, j'adore les graphismes",
  "Tu as prévu un stream rétro demain ?",
  "La config PC tourne trop bien !",
  "Est-ce que tu as fini le jeu à 100% ?",
  "Incroyable skill, j'aurais perdu 100 fois.",
  "Est-ce que le DLC vaut le coup ?",
  "Merci pour les conseils sur la souris !",
  "Salut le chat ! Bon stream à tous o/"
];

const USER_NAMES = [
  "HyperGamer99", "Shadow_Ninja", "SpeedrunGamer", "RetroLover", "Esport_Queen", 
  "NoobMaster", "FPS_Clicker", "GamerGirl_Vibe", "PixelArtFan", "TwitchViewer_x"
];

const BADGE_COLORS = [
  "text-pink-400", "text-cyan-400", "text-emerald-400", "text-yellow-400", 
  "text-violet-400", "text-teal-400", "text-amber-400", "text-red-400"
];

export default function StreamerZone() {
  const [viewers, setViewers] = useState(2450);
  const [followers, setFollowers] = useState(8920);
  const [isLive, setIsLive] = useState(true);
  const [streamTimer, setStreamTimer] = useState("02:45:12");
  const [chatMessages, setChatMessages] = useState<SimulatedChat[]>([
    { id: '1', user: 'Mod_Gamer', message: 'Bienvenue sur la chaîne ! Respectez les règles du chat.', badge: 'mod', color: 'text-rose-400', time: '18:42' },
    { id: '2', user: 'StarGamer', message: 'Hâte de voir la suite, ça va être épique !', badge: 'sub', color: 'text-violet-400', time: '18:42' },
    { id: '3', user: 'NoobMaster', message: 'Salut ! Le setup donne vraiment envie !', color: 'text-cyan-400', time: '18:43' }
  ]);
  const [alert, setAlert] = useState<string | null>(null);

  const [inputChat, setInputChat] = useState("");
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll pour le Twitch Chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, alert]);

  // Horloge du stream simulé
  useEffect(() => {
    const clock = setInterval(() => {
      setStreamTimer(prev => {
        const parts = prev.split(':').map(Number);
        parts[2]++;
        if (parts[2] >= 60) {
          parts[2] = 0;
          parts[1]++;
          if (parts[1] >= 60) {
            parts[1] = 0;
            parts[0]++;
          }
        }
        return parts.map(v => String(v).padStart(2, '0')).join(':');
      });
    }, 1000);
    return () => clearInterval(clock);
  }, []);

  // Génération aléatoire de messages dans le chat toutes les 2.5 secondes
  useEffect(() => {
    if (!isLive) return;

    const chatGen = setInterval(() => {
      const randomUser = USER_NAMES[Math.floor(Math.random() * USER_NAMES.length)];
      const randomMessage = CHAT_TEMPLATE_MESSAGES[Math.floor(Math.random() * CHAT_TEMPLATE_MESSAGES.length)];
      const randomColor = BADGE_COLORS[Math.floor(Math.random() * BADGE_COLORS.length)];
      const isSub = Math.random() > 0.5;
      const isPrime = !isSub && Math.random() > 0.6;
      
      const newMsg: SimulatedChat = {
        id: Date.now().toString() + Math.random(),
        user: randomUser,
        message: randomMessage,
        color: randomColor,
        badge: isSub ? 'sub' : (isPrime ? 'prime' : undefined),
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev.slice(-30), newMsg]);
      
      // Petite chance d'ajuster le nombre de Viewers (+ ou -)
      setViewers(v => Math.max(100, v + Math.floor(Math.random() * 21) - 10));
    }, 2500);

    return () => clearInterval(chatGen);
  }, [isLive]);

  // Soumission d'un message par l'utilisateur
  const handleSendChat = (e: FormEvent) => {
    e.preventDefault();
    if (!inputChat.trim()) return;

    const userMsg: SimulatedChat = {
      id: 'usr_' + Date.now(),
      user: 'Toi (Gamer)',
      message: inputChat,
      badge: 'prime',
      color: 'text-amber-400 font-bold',
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setInputChat("");

    // Petite réponse automatique après 1 seconde pour être fun
    setTimeout(() => {
      const bots = ["EsportPro", "TwitchViewer_x", "HyperGamer99"];
      const rBot = bots[Math.floor(Math.random() * bots.length)];
      const systemTriggerMsg: SimulatedChat = {
        id: 'bot_' + Date.now(),
        user: rBot,
        message: `@Toi (Gamer) Oui tout à fait d'accord avec ça !`,
        color: 'text-emerald-400',
        badge: 'sub',
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, systemTriggerMsg]);
    }, 1200);
  };

  // Déclencher un évènement de Stream
  const triggerStreamAlert = (type: 'sub' | 'bits' | 'raid') => {
    try {
      // Audio Synth pour l'alerte
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch {}

    if (type === 'sub') {
      const alertMsg = "⭐ SHADOW_NINJA vient de s'abonner avec PRIME ! ⭐";
      setAlert(alertMsg);
      setFollowers(prev => prev + 1);
      setTimeout(() => setAlert(null), 4000);
    } else if (type === 'bits') {
      const alertMsg = "💎 RETROLOVER a envoyé 500 BITS ! 'Trop fort ce gameplay !' 💎";
      setAlert(alertMsg);
      setTimeout(() => setAlert(null), 4000);
    } else if (type === 'raid') {
      const alertMsg = "🚀 STREAM_QUEEN lance un RAID avec 450 VIEWERS ! 🚀";
      setAlert(alertMsg);
      setViewers(prev => prev + 450);
      setTimeout(() => setAlert(null), 4500);
    }
  };

  return (
    <div id="stream-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Colonne de gauche : Écran de stream & contrôles */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        
        {/* Mock Player de Stream */}
        <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl">
          {/* Incrustation d'image de streamer */}
          <img 
            src="https://res.cloudinary.com/dvskgpr0q/image/upload/v1779442405/Streamer_Twitch_rk3yeh.png" 
            alt="Gaming Channel Live Stream" 
            referrerPolicy="no-referrer"
            className="w-full h-[320px] sm:h-[420px] object-cover object-center"
          />

          {/* Dégradé sombre */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

          {/* Overlays UI réels du stream */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
            {/* Tag Live */}
            <div className="flex gap-2 items-center">
              {isLive ? (
                <span className="flex items-center gap-1.5 bg-rose-600 text-white px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider animate-pulse">
                  <Radio className="w-3.5 h-3.5" />
                  Direct
                </span>
              ) : (
                <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider">
                  Hors-ligne
                </span>
              )}
              {isLive && (
                <span className="bg-slate-950/70 backdrop-blur-md text-slate-200 px-2.5 py-1 rounded-md text-[10px] font-mono">
                  {streamTimer}
                </span>
              )}
            </div>

            {/* Viewers d'élite */}
            {isLive && (
              <div className="flex items-center gap-1.5 bg-slate-950/70 backdrop-blur-md text-slate-200 px-3 py-1 rounded-md text-xs font-semibold">
                <Users className="w-3.5 h-3.5 text-pink-400" />
                <span>{viewers.toLocaleString('fr-FR')} spectateurs</span>
              </div>
            )}
          </div>

          {/* Titre & Description Overlay au bas du Stream */}
          <div className="absolute bottom-5 left-5 right-5">
            <h4 className="text-base sm:text-lg font-bold text-white tracking-wide flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
              <span>[FR] ULTRA HARDCORE RUN : 100% Succès déverrouillés ! 🏆 | !setup !discord</span>
            </h4>
            <div className="flex gap-4 items-center text-xs text-slate-300 font-medium mt-1">
              <span className="text-pink-400 font-bold">@PixelPassionChannel</span>
              <span className="text-slate-400">Jeu : Action-RPG / Compétition</span>
            </div>
          </div>

          {/* Banner de l'Alerte active */}
          {alert && (
            <div className="absolute inset-x-0 top-18 flex justify-center px-4 animate-bounce">
              <div className="bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500 text-white font-extrabold px-5 py-3 rounded-xl border border-white/20 shadow-[0_10px_25px_rgba(236,72,153,0.5)] text-center text-xs sm:text-sm tracking-wide flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-300 shrink-0" />
                <span>{alert}</span>
              </div>
            </div>
          )}
        </div>

        {/* Console de contrôle de l'Animateur */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl">
          <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-pink-400" />
            <span>Panneau de Contrôle & Interactions</span>
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <button
              onClick={() => setIsLive(!isLive)}
              className={`p-3 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                isLive 
                  ? 'border-rose-800 bg-rose-950/20 text-rose-300 hover:bg-rose-900/20' 
                  : 'border-emerald-850 bg-emerald-950/20 text-emerald-300 hover:bg-emerald-900/20'
              }`}
            >
              {isLive ? 'Arrêter le Live' : 'Démarrer le Live'}
            </button>

            <button
              onClick={() => triggerStreamAlert('sub')}
              disabled={!isLive}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950 text-xs font-bold text-slate-200 hover:border-violet-500 hover:text-violet-400 transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              Alerte : Nouvel Abonnier
            </button>

            <button
              onClick={() => triggerStreamAlert('bits')}
              disabled={!isLive}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950 text-xs font-bold text-slate-200 hover:border-amber-500 hover:text-amber-400 transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              Alerte : Don de Bits
            </button>

            <button
              onClick={() => triggerStreamAlert('raid')}
              disabled={!isLive}
              className="p-3 rounded-lg border border-slate-800 bg-slate-950 text-xs font-bold text-slate-200 hover:border-cyan-500 hover:text-cyan-400 transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              Simuler un Raid 🚀
            </button>
          </div>
        </div>
      </div>

      {/* Colonne de droite : Chat interactif */}
      <div className="lg:col-span-5 flex flex-col gap-5">
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl flex flex-col h-[490px] max-h-[500px]">
          {/* Header du Chat */}
          <div className="flex justify-between items-center pb-3 border-b border-slate-800/60 mb-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4.5 h-4.5 text-indigo-400" />
              <h5 className="text-sm font-bold text-slate-100 uppercase tracking-widest font-sans">Chat du Stream</h5>
            </div>
            {/* Indicateur d'activité */}
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-900/50">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Actif</span>
            </div>
          </div>

          {/* Historique du Chat défilant */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-2 select-text font-sans scrollbar-thin scrollbar-thumb-slate-800">
            {chatMessages.map((msg) => (
              <div key={msg.id} className="text-xs leading-relaxed break-words hover:bg-slate-800/20 p-1.5 rounded transition-all">
                {/* Heure */}
                <span className="text-slate-500 font-mono text-[9px] mr-2">{msg.time}</span>
                
                {/* Badges d'utilisateur Twitch */}
                {msg.badge === 'mod' && (
                  <span className="inline-block bg-rose-600 text-white rounded font-extrabold px-1 text-[8px] uppercase tracking-wider mr-1.5" title="Moderateur">
                    MOD
                  </span>
                )}
                {msg.badge === 'sub' && (
                  <span className="inline-block bg-indigo-600 text-white rounded font-extrabold px-1 text-[8px] uppercase tracking-wider mr-1.5" title="Abonné">
                    SUB
                  </span>
                )}
                {msg.badge === 'prime' && (
                  <span className="inline-block bg-cyan-600 text-white rounded font-extrabold px-1 text-[8px] uppercase tracking-wider mr-1.5" title="Prime Member">
                    ★
                  </span>
                )}

                {/* Nom d'utilisateur */}
                <span className={`font-bold mr-1.5 ${msg.color}`}>{msg.user} :</span>
                
                {/* Message */}
                <span className="text-slate-300 font-normal">{msg.message}</span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Formulaire de saisie utilisateur */}
          <form onSubmit={handleSendChat} className="mt-3.5 pt-3 border-t border-slate-800/60 flex gap-2">
            <input
              type="text"
              value={inputChat}
              onChange={(e) => setInputChat(e.target.value)}
              placeholder={isLive ? "Discute avec la communauté..." : "Le chat est inactif (stream coupé)"}
              disabled={!isLive}
              className="flex-1 bg-slate-950/80 border border-slate-800/80 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 disabled:opacity-50 transition-colors"
            />
            <button
              type="submit"
              disabled={!isLive || !inputChat.trim()}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center justify-center disabled:opacity-40 disabled:pointer-events-none"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Stats Récapitulatives de la chaîne */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-4.5 rounded-2xl grid grid-cols-2 gap-4">
          <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/60 flex flex-col justify-center items-center text-center">
            <Heart className="w-5 h-5 text-rose-500 mb-1" />
            <span className="text-[10px] font-mono text-slate-400 block uppercase">Abonnés (S'abonner)</span>
            <span className="text-sm font-bold text-white font-mono mt-0.5">{followers.toLocaleString('fr-FR')}</span>
            <button 
              onClick={() => setFollowers(prev => prev + 1)}
              className="mt-2 text-[10px] font-mono text-pink-400 hover:underline cursor-pointer"
            >
              + Rejoindre l'aventure
            </button>
          </div>
          
          <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-800/60 flex flex-col justify-center items-center text-center">
            <Share2 className="w-5 h-5 text-indigo-400 mb-1" />
            <span className="text-[10px] font-mono text-slate-400 block uppercase">Partages Twitch</span>
            <span className="text-sm font-bold text-white font-mono mt-0.5">14,240 h d'écoute</span>
            <span className="text-[9px] text-indigo-300 mt-2 font-mono">Streamer d'Affiliation</span>
          </div>
        </div>
      </div>

    </div>
  );
}
