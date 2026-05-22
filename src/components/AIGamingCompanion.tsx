import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, MessageSquare, Bot, AlertCircle, Gamepad2, Settings } from 'lucide-react';
import { Message } from '../types';

const INITIAL_MESSAGES: Message[] = [
  {
    sender: 'system',
    text: "Pixel Companion est en ligne. Prêt à discuter de ta passion pour le gaming ! Pose-moi des questions sur les jeux rétro, demande-moi d'évaluer une configuration PC, ou exige des défis de boss absurdes !",
    role: 'model',
    timestamp: '18:50',
    avatarColor: 'bg-violet-600'
  }
];

const QUICK_PROMPTS = [
  { text: "🕹️ Recommande un RPG rétro méconnu", prompt: "Recommande-moi un jeu de rôle (RPG) rétro méconnu mais chef-d'oeuvre (par exemple sur SNES ou PS1) et explique pourquoi il vaut le détour." },
  { text: "🖥️ Évalue mon setup PC de rêve", prompt: "Donne-moi ta critique drôle et technique de mon setup équipé d'un AMD Ryzen 7 7800X3D et d'une NVIDIA RTX 4090." },
  { text: "⚔️ Propose un défi de boss fou", prompt: "Propose-moi un défi de boss légendaire et ultra-original (ou absurde) à relever dans Eldis Ring ou un jeu de combat." },
  { text: "🎮 Blague du monde e-sport", prompt: "Raconte-moi une blague courte et amusante issue de la culture e-sport ou des joueurs de jeux vidéo compétitifs." }
];

export default function AIGamingCompanion() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [keyError, setKeyError] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: Message = {
      sender: 'Joueur',
      text: textToSend,
      role: 'user',
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      avatarColor: 'bg-indigo-600'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setLoading(true);
    setKeyError(false);

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          systemInstruction: "Tu es un compagnon de jeux vidéo expert et super sympathique appelé 'Pixel Companion'. Tu t'exprimes en français, avec de l'enthousiasme, du tutoiement chaleureux, et parfois des expressions vidéoludiques. Réponds de façon interactive, donne des conseils réalistes mais passionnés, et structure un peu tes réponses avec des puces ou du gras."
        })
      });

      const data = await resp.json();

      if (!resp.ok) {
        throw new Error(data.error || "Une erreur s'est produite lors de la génération.");
      }

      const companionMsg: Message = {
        sender: 'Pixel Companion',
        text: data.text,
        role: 'model',
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        avatarColor: 'bg-violet-600 font-bold'
      };

      setMessages(prev => [...prev, companionMsg]);
    } catch (err: any) {
      console.error(err);
      
      // Fallback local intelligent si la clé Gemini API n'est pas fournie ou s'il y a un souci réseau
      setKeyError(true);
      
      // On prépare une réponse de secours amusante et immersive pour ne pas bloquer le joueur !
      let fallbackText = "Désolé l'ami ! Ma puce neuronale Gemini n'est pas tout à fait raccordée au réseau d'alimentation globale.";
      
      if (textToSend.toLowerCase().includes('rpg') || textToSend.toLowerCase().includes('recommande')) {
        fallbackText = "⚔️ **Recommandation Hors-ligne d'Urgence : Chrono Cross (PS1)** ! Un RPG légendaire avec une bande-son somptueuse de Yasunori Mitsuda et un voyage dimensionnel inoubliable avec 45 personnages recrutables. Une pépite intemporelle pour tout passionné !";
      } else if (textToSend.toLowerCase().includes('rétablir') || textToSend.toLowerCase().includes('setup') || textToSend.toLowerCase().includes('rtx')) {
        fallbackText = "🔥 **Diagnostic local : Brutal & Validé !** Ryzen 7800X3D + RTX 4090 ? Tu es entré dans la cour des rois. C'est l'équivalent d'un réacteur de vaisseau spatial. Tu lances n'importe quel blockbuster 4K à 150 FPS tout en chauffant ton café à côté. Attention aux factures d'électricité !";
      } else if (textToSend.toLowerCase().includes('boss') || textToSend.toLowerCase().includes('défi')) {
        fallbackText = "🏆 **Défi Hardcore : Le Chevalier aveuglé !** Bat Malenia (Elden Ring) ou un boss de ton choix en coupant la musique et en portant uniquement l'armure de départ, de dos ! Utilise le retour haptique uniquement pour anticiper les chocs. Un défi réservé aux divinités du pad !";
      } else if (textToSend.toLowerCase().includes('blague') || textToSend.toLowerCase().includes('esport')) {
        fallbackText = "😂 **Humour Gaming :** Pourquoi les programmeurs de jeux vidéo détestent-ils la nature ? Parce qu'il y a beaucoup trop de bugs en dehors du salon, et qu'on ne peut pas désactiver le Ray Tracing du soleil !";
      } else {
        fallbackText = "✨ **Pixel Companion en veille :** Je sens ta passion débordante, mais j'aurais besoin que tu alimentes mon noyau central en configurant ta **GEMINI_API_KEY** dans l'onglet des **secrets** de ton application pour que je puisse te répondre sans limite de manière ultra-intelligente !";
      }

      setTimeout(() => {
        const fallbackMsg: Message = {
          sender: 'Pixel Companion (Failsafe)',
          text: fallbackText + "\n\n*(Note technique : Pour déverrouiller l'expérience IA en temps réel complète de Gemini 2.5, ajoute simplement ta clé API dans les paramètres du projet).* ",
          role: 'model',
          timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
          avatarColor: 'bg-emerald-600'
        };
        setMessages(prev => [...prev, fallbackMsg]);
        setLoading(false);
      }, 1000);
      return;
    }

    setLoading(false);
  };

  return (
    <div id="ai-section" className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl flex flex-col h-[520px] max-h-[550px]">
      
      {/* Discord / AI Banner */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-800/60 mb-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-violet-600/25 border border-violet-500/40 flex items-center justify-center text-violet-400">
            <Bot className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white tracking-wider">Pixel Companion AI</h4>
            <span className="text-[10px] text-slate-400 block font-mono">Modèle : Gemini 2.5 Flash</span>
          </div>
        </div>

        {/* Indicateur de clé API */}
        {keyError && (
          <div className="flex items-center gap-1 text-[10px] text-amber-400 bg-amber-950/40 px-2 py-1 rounded border border-amber-900/40 font-mono">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Clé API manquante (Mode sécurisé actif)</span>
          </div>
        )}
      </div>

      {/* Zone de Chat défilante */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1.5 scrollbar-thin scrollbar-thumb-slate-800">
        {messages.map((msg, index) => (
          <div 
            key={index} 
            className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
              msg.role === 'user' ? 'bg-indigo-950/15 border border-indigo-950/25 ml-4' : 'bg-slate-950/35 border border-slate-950/45 mr-4'
            }`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-lg ${msg.avatarColor} shrink-0 text-white flex items-center justify-center text-xs font-bold font-mono uppercase`}>
              {msg.sender === 'Joueur' ? 'U' : 'AI'}
            </div>

            {/* Corps du message */}
            <div className="flex-1 flex flex-col gap-1">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-200">{msg.sender}</span>
                <span className="text-[8.5px] font-mono text-slate-500">{msg.timestamp}</span>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed font-sans whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}

        {/* loader */}
        {loading && (
          <div className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-950/35 border border-slate-950/45 mr-4 animate-pulse">
            <div className="w-8 h-8 rounded-lg bg-violet-800 shrink-0 text-white flex items-center justify-center text-xs font-bold">
              ...
            </div>
            <div className="flex-1 flex flex-col gap-1.5 justify-center py-1">
              <span className="text-[10px] font-mono text-slate-400 block">Pixel Companion réfléchit...</span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce delay-100" />
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce delay-200" />
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce delay-300" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Pilules de requêtes rapides */}
      <div className="py-2.5 border-t border-slate-800/40 select-none shrink-0 overflow-x-auto whitespace-nowrap scrollbar-none flex gap-2">
        {QUICK_PROMPTS.map((promptObj, i) => (
          <button
            key={i}
            onClick={() => handleSend(promptObj.prompt)}
            disabled={loading}
            className="inline-block px-3 py-1.5 bg-slate-950 text-[10.5px] font-medium text-slate-300 rounded-lg border border-slate-800 hover:border-violet-500 hover:text-white transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
          >
            {promptObj.text}
          </button>
        ))}
      </div>

      {/* Formulaire de saisie principal */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputText);
        }}
        className="pt-2.5 border-t border-slate-800/60 flex gap-2 shrink-0"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Demande l'avis de Pixel Companion ou pose une question..."
          disabled={loading}
          className="flex-1 bg-slate-950/80 border border-slate-800 px-3.5 py-2 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 disabled:opacity-50 transition-colors"
        />
        <button
          type="submit"
          disabled={loading || !inputText.trim()}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center justify-center gap-1 disabled:opacity-40 disabled:pointer-events-none"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
