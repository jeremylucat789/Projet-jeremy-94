import { useState, useEffect, useRef } from 'react';
import { Gamepad2, Play, RotateCcw, Volume2, Award, BookOpen, VolumeX, CheckCircle, AlertTriangle } from 'lucide-react';
import { QuizQuestion } from '../types';

const RETRO_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: "En quelle année le jeu d'arcade légendaire 'Pac-Man' est-il sorti au Japon ?",
    options: ["1978", "1980", "1982", "1985"],
    correctIndex: 1,
    explanation: "Pac-Man est sorti au Japon par Namco le 22 mai 1980, devenant instantanément une icône de la culture populaire."
  },
  {
    id: 2,
    question: "Quelle console 16-bits arborait fièrement le slogan publicitaire 'Genesis does what Nintendon't' ?",
    options: ["Super Nintendo", "Sega Mega Drive / Genesis", "PC Engine", "Atari Jaguar"],
    correctIndex: 1,
    explanation: "C'est Sega aux États-Unis qui a mené cette campagne agressive pour positionner la Sega Genesis face à la NES/SNES."
  },
  {
    id: 3,
    question: "Qui est le compositeur original décisif du thème musical de Tetris (Korobeiniki) ?",
    options: ["Musique folklorique russe", "Koji Kondo", "Nobuo Uematsu", "Alexey Pajitnov"],
    correctIndex: 0,
    explanation: "Korobeiniki (Les Colporteurs) est une chanson folklorique russe du 19ème siècle, adaptée par Nintendo en 1989 pour la version Game Boy."
  },
  {
    id: 4,
    question: "Quel célèbre créateur est à l'origine de Mario, Zelda et Donkey Kong ?",
    options: ["Hideo Kojima", "Shigeru Miyamoto", "Yu Suzuki", "Masahiro Sakurai"],
    correctIndex: 1,
    explanation: "Shigeru Miyamoto est l'esprit génial à l'origine d'un grand nombre d'exclusivités intemporelles de Nintendo."
  }
];

export default function RetroArcade() {
  // --- Éclairage sonore ---
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Fonction utilitaire pour sons 8-bits
  const playRetroSound = (type: 'laser' | 'hit' | 'start' | 'over' | 'coin') => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'start') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'laser') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (type === 'hit') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(40, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } else if (type === 'over') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.setValueAtTime(150, ctx.currentTime + 0.15);
        osc.frequency.setValueAtTime(75, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.45);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      } else if (type === 'coin') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      }
    } catch (e) {
      console.warn("AudioContext non supporté ou bloqué par le navigateur", e);
    }
  };

  // --- Jeu d'Arcade : Space Dodger ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const [gameState, setGameState] = useState<'idle' | 'running' | 'over'>('idle');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem('arcade_high_score') || '0');
  });

  // Constantes & Refs de jeu
  const playerRef = useRef({ x: 150, y: 220, width: 24, height: 16, color: '#ec4899', speed: 8 });
  const obstaclesRef = useRef<{ x: number, y: number, width: number, height: number, speed: number, color: string }[]>([]);
  const coinsRef = useRef<{ x: number, y: number, radius: number, speed: number, collected: boolean }[]>([]);
  const requestRef = useRef<number | null>(null);
  const keysRef = useRef<{ [key: string]: boolean }>({});

  const startArcadeGame = () => {
    playRetroSound('start');
    setGameState('running');
    setScore(0);
    playerRef.current.x = 150;
    obstaclesRef.current = [];
    coinsRef.current = [];
    keysRef.current = {};
  };

  // Resize canvas dynamiquement
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = 400;
      canvas.height = 250;
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Gestion clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code) && gameState === 'running') {
        e.preventDefault();
      }
      keysRef.current[e.code] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState]);

  // Boucle de jeu
  useEffect(() => {
    if (gameState !== 'running') {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let localScore = 0;
    let spawnTimer = 0;
    let soundCooldown = 0;

    const gameLoop = () => {
      spawnTimer++;
      if (soundCooldown > 0) soundCooldown--;

      // Effacer le canvas
      ctx.fillStyle = '#0f172a'; // Slate-900 (Fonds)
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Dessiner étoiles de fonds rétro
      ctx.fillStyle = '#334155';
      for (let i = 0; i < 15; i++) {
        const starX = (Math.sin(i * 99 + spawnTimer * 0.05) + 1.2) * (canvas.width / 2);
        const starY = (i * 27 + spawnTimer * 1.5) % canvas.height;
        ctx.fillRect(starX, starY, 1.5, 1.5);
      }

      // Deplacement Player
      const player = playerRef.current;
      if (keysRef.current['ArrowLeft'] || keysRef.current['KeyA']) {
        player.x = Math.max(0, player.x - player.speed);
      }
      if (keysRef.current['ArrowRight'] || keysRef.current['KeyD']) {
        player.x = Math.min(canvas.width - player.width, player.x + player.speed);
      }

      // Dessiner Vaisseau Player (Style rétro pixel)
      ctx.fillStyle = player.color;
      // Corps
      ctx.fillRect(player.x, player.y, player.width, player.height);
      // Canons latéraux
      ctx.fillStyle = '#a855f7'; // Violet
      ctx.fillRect(player.x - 4, player.y + 6, 4, 10);
      ctx.fillRect(player.x + player.width, player.y + 6, 4, 10);
      // Nez du vaisseau
      ctx.fillStyle = '#06b6d4'; // Cyan
      ctx.fillRect(player.x + (player.width / 2) - 4, player.y - 4, 8, 4);

      // Génération Obstacles (Météors)
      if (spawnTimer % 45 === 0) {
        const obstacleWidth = Math.random() * 25 + 15;
        obstaclesRef.current.push({
          x: Math.random() * (canvas.width - obstacleWidth),
          y: -25,
          width: obstacleWidth,
          height: 18,
          speed: Math.random() * 2 + 3 + (localScore * 0.08),
          color: Math.random() > 0.5 ? '#f43f5e' : '#f97316' // Rouge ou Orange
        });
      }

      // Génération Bonus d'énergie
      if (spawnTimer % 130 === 0) {
        coinsRef.current.push({
          x: Math.random() * (canvas.width - 15) + 7,
          y: -20,
          radius: 6,
          speed: Math.random() * 1.5 + 2.5,
          collected: false
        });
      }

      // Mise à jour Obstacles
      const obstacles = obstaclesRef.current;
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.y += obs.speed;

        // Dessiner méteor rétro
        ctx.fillStyle = obs.color;
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        
        ctx.fillStyle = '#7f1d1d'; // Effet de cratère sombre interne
        ctx.fillRect(obs.x + 3, obs.y + 3, obs.width - 6, obs.height - 6);

        // Collision detection avec Player
        if (
          player.x < obs.x + obs.width &&
          player.x + player.width > obs.x &&
          player.y < obs.y + obs.height &&
          player.y + player.height > obs.y
        ) {
          // Mort !
          playRetroSound('hit');
          setTimeout(() => playRetroSound('over'), 100);
          setGameState('over');
          
          if (localScore > highScore) {
            setHighScore(localScore);
            localStorage.setItem('arcade_high_score', localScore.toString());
          }
          return;
        }

        // Nettoyer si sorti de l'écran
        if (obs.y > canvas.height) {
          obstacles.splice(i, 1);
          localScore += 5; // Points réguliers gagnés en esquivant
          setScore(localScore);
        }
      }

      // Mise à jour Bonus
      const coins = coinsRef.current;
      for (let i = coins.length - 1; i >= 0; i--) {
        const coin = coins[i];
        coin.y += coin.speed;

        // Dessiner orbe d'énergie
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#eab308';
        ctx.fillStyle = '#eab308'; // Jaune or
        ctx.beginPath();
        ctx.arc(coin.x, coin.y, coin.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // reset shadow

        // Collision detection
        const dist = Math.hypot(coin.x - (player.x + player.width / 2), coin.y - (player.y + player.height / 2));
        if (dist < coin.radius + player.width / 2) {
          playRetroSound('coin');
          coins.splice(i, 1);
          localScore += 50; // Gros bonus pour capture de pièces !
          setScore(localScore);
          continue;
        }

        if (coin.y > canvas.height) {
          coins.splice(i, 1);
        }
      }

      requestRef.current = requestRef.current = requestAnimationFrame(gameLoop);
    };

    requestRef.current = requestRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState]);

  // Commandes tactiles d'appoint
  const handleTouchMove = (direction: 'L' | 'R') => {
    const player = playerRef.current;
    const canvas = canvasRef.current;
    if (!canvas || gameState !== 'running') return;
    
    if (direction === 'L') {
      player.x = Math.max(0, player.x - 18);
    } else {
      player.x = Math.min(canvas.width - player.width, player.x + 18);
    }
  };


  // --- Trivia Rétro State ---
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleSelectAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    if (idx === RETRO_QUIZ[currentQuizIndex].correctIndex) {
      setQuizScore(prev => prev + 1);
      playRetroSound('coin');
    } else {
      playRetroSound('hit');
    }
  };

  const nextQuestion = () => {
    setSelectedAnswer(null);
    if (currentQuizIndex < RETRO_QUIZ.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuizIndex(0);
    setSelectedAnswer(null);
    setQuizScore(0);
    setQuizFinished(false);
  };


  return (
    <div id="retro-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Colonne de Gauche : Image et Cabinet d'Arcade interactif */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl group">
          <img 
            src="https://res.cloudinary.com/dvskgpr0q/image/upload/v1779442406/Arcade_r_tro_oudeto.png" 
            alt="Arcade Retro Terminal" 
            referrerPolicy="no-referrer"
            className="w-full h-[320px] sm:h-[350px] object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
          
          <div className="absolute top-4 right-4 bg-yellow-500/90 text-slate-950 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-sans">
            Vintage Arcade
          </div>

          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-xl font-bold text-slate-100 tracking-tight">Le Cabinet Rétro</h3>
            <p className="text-slate-300 text-sm mt-1">
              De Pac-Man à Space Invaders, l'âge d'or des années 80 vibre à nouveau dans notre salon avec des joysticks robustes et une esthétique pixel art éternelle.
            </p>
          </div>
        </div>

        {/* Le meuble d'Arcade Mini-Jeu */}
        <div ref={containerRef} className="bg-slate-950 rounded-2xl border-4 border-slate-800 relative z-0 flex flex-col overflow-hidden max-w-full">
          {/* Tête de meuble lumineuse */}
          <div className="bg-slate-900 border-b-4 border-slate-800 px-4 py-2.5 flex justify-between items-center text-xs font-mono">
            <div className="flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-extrabold tracking-widest text-[11px] uppercase">ASTEROID DODGER 8-BIT</span>
            </div>
            {/* Toggle Muet */}
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-1 px-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1 cursor-pointer transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-rose-400" />}
              <span className="text-[10px] hidden sm:inline">{soundEnabled ? 'Sons On' : 'Muet'}</span>
            </button>
          </div>

          {/* Écran Canvas principal de jeu */}
          <div className="relative bg-[#0f172a] flex justify-center items-center w-full grow select-none border-b border-slate-900">
            <canvas 
              ref={canvasRef} 
              className="block w-full h-[250px] cursor-none max-w-full"
            />

            {/* Overlay d'état non-démarré ou mort */}
            {gameState !== 'running' && (
              <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-6 text-center z-10">
                {gameState === 'idle' ? (
                  <>
                    <p className="text-slate-400 text-xs uppercase font-mono tracking-widest leading-relaxed mb-3">Insérer une pièce pour lancer la partie</p>
                    <h4 className="text-xl font-black text-emerald-400 font-mono tracking-wider drop-shadow-[0_2px_4px_rgba(16,185,129,0.3)] mb-4">ASTEROID DODGER</h4>
                    <button
                      onClick={startArcadeGame}
                      className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase cursor-pointer flex items-center gap-2 transition-transform active:scale-95 shadow-[0_4px_12px_rgba(16,185,129,0.4)]"
                    >
                      <Play className="w-4.5 h-4.5 fill-current" />
                      Jouer (Insert Coin)
                    </button>
                  </>
                ) : (
                  <>
                    <h4 className="text-2xl font-black text-rose-500 font-mono tracking-widest mb-1 animate-bounce">GAME OVER</h4>
                    <p className="text-slate-300 font-bold mb-3 font-mono text-sm uppercase">Score final de l'esquive : <span className="text-yellow-400 font-mono">{score}</span> points</p>
                    <button
                      onClick={startArcadeGame}
                      className="px-5 py-2.5 rounded-lg bg-pink-500 hover:bg-pink-400 text-white font-bold text-xs uppercase cursor-pointer flex items-center gap-2 transition-transform active:scale-95 shadow-[0_4px_12px_rgba(236,72,153,0.4)]"
                    >
                      <RotateCcw className="w-4.5 h-4.5" />
                      Rejouer (Try again)
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Tableau de commande physique / Console boutons */}
          <div className="bg-slate-900 p-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            {/* Scores */}
            <div className="flex justify-around items-center bg-slate-950 py-2.5 px-3 rounded-lg border border-slate-800">
              <div className="text-center">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">Score Actuel</span>
                <span className="text-base font-extrabold font-mono text-emerald-400">{score}</span>
              </div>
              <div className="w-px h-6 bg-slate-800" />
              <div className="text-center">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">Record Global</span>
                <span className="text-base font-extrabold font-mono text-yellow-400">{highScore}</span>
              </div>
            </div>

            {/* Flèches pour contrôles tactiles - pratique pour l'iframe et le mobile! */}
            <div className="flex gap-2 justify-center">
              <button 
                onMouseDown={() => handleTouchMove('L')} 
                onTouchStart={() => handleTouchMove('L')}
                className="w-12 h-10 select-none cursor-pointer rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-slate-650 border border-slate-700 text-slate-200 text-lg font-black flex items-center justify-center transition-all"
              >
                ◀
              </button>
              <button 
                onMouseDown={() => handleTouchMove('R')} 
                onTouchStart={() => handleTouchMove('R')}
                className="w-12 h-10 select-none cursor-pointer rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-slate-650 border border-slate-700 text-slate-200 text-lg font-black flex items-center justify-center transition-all"
              >
                ▶
              </button>
              <div className="flex flex-col justify-center pl-1 text-[9px] text-slate-400 font-mono leading-tight">
                <span>◀ / ▶ Tactile</span>
                <span>Clavier: flèches ou A / D</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Colonne de Droite : Le Quiz de l'Histoire Rétrogaming */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800/60 mb-5">
            <BookOpen className="w-5 h-5 text-yellow-400" />
            <div>
              <h4 className="text-lg font-bold text-white tracking-tight">Trivia de l'Histoire Gaming</h4>
              <p className="text-slate-400 text-xs mt-0.5">Teste ta culture sur les origines du pixel !</p>
            </div>
          </div>

          {!quizFinished ? (
            <div className="flex flex-col gap-4">
              {/* Question */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                <div className="flex justify-between text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest mb-2.5">
                  <span>Question {currentQuizIndex + 1} de {RETRO_QUIZ.length}</span>
                  <span>Score : {quizScore}</span>
                </div>
                <h5 className="text-sm font-semibold text-slate-200 leading-relaxed font-sans mt-1">
                  {RETRO_QUIZ[currentQuizIndex].question}
                </h5>
              </div>

              {/* Sélection des réponses */}
              <div className="flex flex-col gap-2.5">
                {RETRO_QUIZ[currentQuizIndex].options.map((option, idx) => {
                  let buttonClass = "border-slate-800 bg-slate-950/40 text-slate-300 hover:border-slate-700 hover:bg-slate-900/50";
                  
                  if (selectedAnswer !== null) {
                    if (idx === RETRO_QUIZ[currentQuizIndex].correctIndex) {
                      buttonClass = "border-emerald-500 bg-emerald-500/10 text-emerald-300";
                    } else if (idx === selectedAnswer) {
                      buttonClass = "border-rose-500 bg-rose-500/10 text-rose-300";
                    } else {
                      buttonClass = "border-slate-800 bg-slate-950/20 text-slate-500 pointer-events-none";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectAnswer(idx)}
                      disabled={selectedAnswer !== null}
                      className={`w-full p-3 text-left text-xs rounded-xl border transition-all cursor-pointer font-sans font-medium flex items-center justify-between ${buttonClass}`}
                    >
                      <span>{option}</span>
                      {selectedAnswer !== null && idx === RETRO_QUIZ[currentQuizIndex].correctIndex && (
                        <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0 ml-2" />
                      )}
                      {selectedAnswer !== null && idx === selectedAnswer && idx !== RETRO_QUIZ[currentQuizIndex].correctIndex && (
                        <AlertTriangle className="w-4.5 h-4.5 text-rose-400 shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explication informative après réponse */}
              {selectedAnswer !== null && (
                <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/60 animate-fade-in">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">🔍 Le Savais-tu ?</span>
                  <p className="text-slate-300 text-xs leading-relaxed font-normal">{RETRO_QUIZ[currentQuizIndex].explanation}</p>
                  
                  {/* Bouton Suivant */}
                  <div className="flex justify-end mt-3.5">
                    <button
                      onClick={nextQuestion}
                      className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase cursor-pointer"
                    >
                      {currentQuizIndex === RETRO_QUIZ.length - 1 ? "Fin du Quiz" : "Suivant"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Quiz terminé
            <div className="flex flex-col items-center justify-center text-center p-6 bg-slate-950/50 rounded-xl border border-slate-800">
              <Award className="w-12 h-12 text-yellow-500 mb-3 animate-bounce" />
              <h5 className="text-base font-bold text-white uppercase tracking-wider">Quiz Terminé !</h5>
              <p className="text-slate-300 text-sm mt-1.5 leading-relaxed">
                Tu as obtenu un score de <span className="text-yellow-400 font-extrabold">{quizScore} / {RETRO_QUIZ.length}</span> questions correctes.
              </p>
              
              <div className="mt-4 text-xs font-mono text-slate-400">
                {quizScore === RETRO_QUIZ.length ? (
                  <span className="text-emerald-400 font-bold">Légendaire ! Tu possèdes l'âme d'un gamer vintage d'exception.</span>
                ) : quizScore >= RETRO_QUIZ.length / 2 ? (
                  <span className="text-indigo-400 font-bold">Pas mal ! Tes connaissances rétro sont solides.</span>
                ) : (
                  <span className="text-rose-400 font-bold">Continue de fouiller l'histoire informatique, tu y es presque !</span>
                )}
              </div>

              <button
                onClick={restartQuiz}
                className="mt-6 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase cursor-pointer flex items-center gap-1.5 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                Refaire le Quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
