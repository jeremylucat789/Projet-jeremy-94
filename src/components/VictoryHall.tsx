import { useState, useEffect, FormEvent } from 'react';
import { Award, Trophy, Calendar, Sparkles, BookOpen, Plus, ShieldAlert, Star, Check } from 'lucide-react';
import { GamingVictory } from '../types';

const INITIAL_VICTORIES: GamingVictory[] = [
  {
    id: 'v1',
    gameTitle: "Elden Ring",
    victoryTitle: "Dieu du Sanctuaire terrassé sans heurts",
    date: "14 Octobre 2025",
    description: "Malenia battue après 47 tentatives épiques en utilisant uniquement une rapière classique. Concentré de build esquive pure, de sueur et de larmes de joie.",
    difficulty: "Légendaire"
  },
  {
    id: 'v2',
    gameTitle: "Portal 2",
    victoryTitle: "Speedrun optimal en moins d'une heure",
    date: "02 Février 2026",
    description: "Achevé le jeu entier avec zéro erreur de gravité et des portails placés au pixel près. Sensation fantastique de flotter dans l'architecture scientifique d'Aperture Science.",
    difficulty: "Difficile"
  },
  {
    id: 'v3',
    gameTitle: "Super Mario World",
    victoryTitle: "Le monde caché à 100% complété !",
    date: "19 Mars 2026",
    description: "Découverte de l'accès à l'Area Spéciale secrète et complétion des huit parcours de l'extrême (Tubular, Way Out, etc.) avec la célèbre palette de couleur rétro altérée !",
    difficulty: "Extrême"
  }
];

export default function VictoryHall() {
  const [victories, setVictories] = useState<GamingVictory[]>(() => {
    const saved = localStorage.getItem('gaming_victories');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_VICTORIES;
      }
    }
    return INITIAL_VICTORIES;
  });

  const [gameTitle, setGameTitle] = useState("");
  const [victoryTitle, setVictoryTitle] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState<GamingVictory['difficulty']>("Normal");
  const [showAddForm, setShowAddForm] = useState(false);
  const [showSuccessBadge, setShowSuccessBadge] = useState(false);

  useEffect(() => {
    localStorage.setItem('gaming_victories', JSON.stringify(victories));
  }, [victories]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!gameTitle.trim() || !victoryTitle.trim() || !description.trim()) return;

    const newVic: GamingVictory = {
      id: 'custom_' + Date.now(),
      gameTitle: gameTitle.trim(),
      victoryTitle: victoryTitle.trim(),
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      description: description.trim(),
      difficulty,
      isCustom: true
    };

    setVictories(prev => [newVic, ...prev]);
    setGameTitle("");
    setVictoryTitle("");
    setDescription("");
    setDifficulty("Normal");
    setShowAddForm(false);
    
    setShowSuccessBadge(true);
    setTimeout(() => setShowSuccessBadge(false), 3000);
  };

  const deleteVictory = (id: string) => {
    setVictories(prev => prev.filter(v => v.id !== id));
  };

  const getDifficultyBadgeColor = (diff: GamingVictory['difficulty']) => {
    switch(diff) {
      case 'Facile': return 'bg-emerald-950/80 border-emerald-900 text-emerald-300';
      case 'Normal': return 'bg-blue-950/80 border-blue-900 text-blue-300';
      case 'Difficile': return 'bg-orange-950/80 border-orange-900 text-orange-400';
      case 'Extrême': return 'bg-pink-950/80 border-pink-900 text-pink-400';
      case 'Légendaire': return 'bg-violet-950/80 border-violet-900 text-violet-300 animate-pulse';
    }
  };

  return (
    <div id="victory-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Colonne de gauche : Image de Victoire & Galerie des Badges */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        
        {/* Image Victoire Console */}
        <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl group">
          <img 
            src="https://res.cloudinary.com/dvskgpr0q/image/upload/v1779442406/Victoire_console_jnbo1e.png" 
            alt="Gaming Victory achievement console display" 
            referrerPolicy="no-referrer"
            className="w-full h-[320px] sm:h-[350px] object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
          
          <div className="absolute top-4 left-4 bg-emerald-600/95 text-white px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest uppercase flex items-center gap-1">
            <Trophy className="w-3 h-3" />
            <span>Success Unlocked</span>
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-xl font-bold text-white tracking-tight">Le Sommet de la Compétition</h3>
            <p className="text-slate-300 text-sm mt-1 leading-relaxed">
              Arriver au générique de fin, dévaler un boss optionnel légendaire, décrocher le platine : chaque victoire grave notre mémoire de précieux moments de gloire.
            </p>
          </div>
        </div>

        {/* Salle des Trophées de la communauté */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
            <Award className="w-4.5 h-4.5 text-yellow-400" />
            <span>Ma Vitrine de Badges</span>
          </h4>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-950/50 p-3.5 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="w-9 h-9 rounded-full bg-violet-950 flex items-center justify-center text-violet-400 border border-violet-800 shadow-md mb-2">
                <Trophy className="w-4.5 h-4.5" />
              </div>
              <span className="text-xs font-bold text-slate-200 block">Platinium Master</span>
              <span className="text-[9px] text-slate-400 font-mono mt-0.5 uppercase">36 Succès de Platine</span>
            </div>

            <div className="bg-slate-950/50 p-3.5 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="w-9 h-9 rounded-full bg-pink-950 flex items-center justify-center text-pink-400 border border-pink-800 shadow-md mb-2">
                <Star className="w-4.5 h-4.5" />
              </div>
              <span className="text-xs font-bold text-slate-200 block">No-Damage Boss</span>
              <span className="text-[9px] text-slate-400 font-mono mt-0.5 uppercase">Combat Zéro Souffle</span>
            </div>

            <div className="bg-slate-950/50 p-3.5 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="w-9 h-9 rounded-full bg-cyan-950 flex items-center justify-center text-cyan-400 border border-cyan-800 shadow-md mb-2">
                <Calendar className="w-4.5 h-4.5" />
              </div>
              <span className="text-xs font-bold text-slate-200 block">Gamer Nocturne</span>
              <span className="text-[9px] text-slate-400 font-mono mt-0.5 uppercase">360 jours actifs</span>
            </div>

            <div className="bg-slate-950/50 p-3.5 rounded-xl border border-slate-800 flex flex-col items-center text-center">
              <div className="w-9 h-9 rounded-full bg-amber-950 flex items-center justify-center text-amber-500 border border-amber-800 shadow-md mb-2">
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <span className="text-xs font-bold text-slate-200 block">Historien Rétro</span>
              <span className="text-[9px] text-slate-400 font-mono mt-0.5 uppercase">15 bornes terminées</span>
            </div>
          </div>
        </div>
      </div>

      {/* Colonne de droite : Journal des succès & Bouton Ajouter */}
      <div className="lg:col-span-7 flex flex-col gap-5">
        
        {/* Titre & Ajout avec effet de réussite réussi */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pb-3 border-b border-slate-800/60 mb-1">
          <div>
            <h4 className="text-xl font-bold text-white tracking-tight">Chronique de mes Exploits</h4>
            <p className="text-slate-400 text-xs mt-0.5">Tes grands accomplissements sauvegardés</p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5 shadow-[0_4px_12px_rgba(99,102,241,0.2)] self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            {showAddForm ? "Fermer l'onglet" : "Enregistrer un Exploit"}
          </button>
        </div>

        {/* Message de succès */}
        {showSuccessBadge && (
          <div className="bg-emerald-950/80 border border-emerald-900/50 p-3 rounded-xl flex items-center gap-2 text-emerald-300 text-xs font-serif shadow-md antialiased transition-all">
            <Check className="w-4.5 h-4.5 text-emerald-400" />
            <span><strong>Félicitations !</strong> Ton exploit s'est correctement ajouté à la chronique de tes victoires.</span>
          </div>
        )}

        {/* Formulaire d'ajout d'exploit */}
        {showAddForm && (
          <form onSubmit={handleSubmit} className="bg-slate-900/90 border border-indigo-500/30 p-5 rounded-2xl flex flex-col gap-4.5 shadow-xl animate-fade-in relative z-10">
            <h5 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Créer un nouveau Record</h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-sans">Nom du Jeu</label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Sekiro, God of War..."
                  value={gameTitle}
                  onChange={(e) => setGameTitle(e.target.value)}
                  className="bg-slate-950/80 border border-slate-800 px-3.5 py-2 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-sans">Titre de l'Aventure / exploit</label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Boss final No-hit, 100% complété..."
                  value={victoryTitle}
                  onChange={(e) => setVictoryTitle(e.target.value)}
                  className="bg-slate-950/80 border border-slate-800 px-3.5 py-2 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-sans">Niveau de Difficulté</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as GamingVictory['difficulty'])}
                  className="bg-slate-950 border border-slate-800 px-3.5 py-2 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20"
                >
                  <option value="Facile">Facile</option>
                  <option value="Normal">Normal</option>
                  <option value="Difficile">Difficile</option>
                  <option value="Extrême">Extrême</option>
                  <option value="Légendaire">Légendaire</option>
                </select>
              </div>
              
              <div className="flex flex-col justify-end text-right text-[10px] text-indigo-400 italic">
                <span>* L'exploit sera persistant dans ton navigateur.</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-sans">Raconte ton Histoire (Comment as-tu vaincu ?)</label>
              <textarea
                required
                rows={3}
                placeholder="Décris tes sensations, le build utilisé, l'ambiance lors de ce moment historique..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-slate-950/80 border border-slate-800 px-3.5 py-2 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-450 hover:to-indigo-550 text-white font-bold text-xs uppercase rounded-xl cursor-pointer shadow-md transition-all active:scale-[0.99]"
            >
              Enregistrer l'exploit à jamais 🏆
            </button>
          </form>
        )}

        {/* Liste des Victoires */}
        <div className="flex flex-col gap-4">
          {victories.map((victory) => (
            <div 
              key={victory.id} 
              className="bg-slate-900/60 backdrop-blur-md border border-slate-850 p-5 rounded-2xl flex flex-col gap-3 relative hover:border-slate-750 transition-colors"
            >
              <div className="flex flex-wrap justify-between items-start gap-2">
                <div className="flex flex-col">
                  {/* Titre du jeu */}
                  <span className="text-xs font-bold text-indigo-400 font-sans tracking-wide uppercase">{victory.gameTitle}</span>
                  {/* Titre de l'exploit */}
                  <h5 className="text-base font-bold text-slate-100 font-sans tracking-tight mt-0.5">{victory.victoryTitle}</h5>
                </div>
                {/* Niveau de difficulté */}
                <span className={`px-2.5 py-1 text-[9px] font-bold rounded-full border ${getDifficultyBadgeColor(victory.difficulty)}`}>
                  {victory.difficulty}
                </span>
              </div>

              {/* Description narrative */}
              <p className="text-slate-300 text-xs font-normal leading-relaxed">{victory.description}</p>

              {/* Footer de l'exploit */}
              <div className="flex justify-between items-center pt-2.5 border-t border-slate-800/40 text-[10px] font-mono text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-600" />
                  <span>{victory.date}</span>
                </div>
                {victory.isCustom && (
                  <button
                    onClick={() => deleteVictory(victory.id)}
                    className="text-rose-500 hover:underline hover:text-rose-400 cursor-pointer text-[10px]"
                  >
                    Effacer
                  </button>
                )}
              </div>
            </div>
          ))}

          {victories.length === 0 && (
            <div className="text-center p-8 bg-slate-950/20 border border-slate-800 border-dashed rounded-2xl">
              <ShieldAlert className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-slate-400 text-xs">Aucune victoire n'est enregistrée pour l'instant.</p>
              <span className="text-[10px] text-slate-500 block mt-1">Utilise le bouton ci-dessus pour ajouter ton premier exploit !</span>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
