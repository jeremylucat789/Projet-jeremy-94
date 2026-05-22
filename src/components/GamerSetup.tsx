import { useState } from 'react';
import { Cpu, Maximize2, Zap, Sliders, Check, Flame, Palette } from 'lucide-react';

const CPUS = [
  { name: "AMD Ryzen 7 7800X3D", specs: "8 coeurs / 16 threads - 4.2 GHz (Boost 5.0 GHz)", rating: 98 },
  { name: "Intel Core i9-14900K", specs: "24 coeurs / 32 threads - 3.2 GHz (Boost 6.0 GHz)", rating: 99 },
  { name: "AMD Ryzen 5 7600X", specs: "6 coeurs / 12 threads - 4.7 GHz (Boost 5.3 GHz)", rating: 78 }
];

const GPUS = [
  { name: "NVIDIA GeForce RTX 4090 24Go", specs: "DLSS 3.0 & Ray Tracing suprême", rating: 100 },
  { name: "NVIDIA GeForce RTX 4070 Ti Super", specs: "Idéal pour le 1440p / 4K fluide", rating: 85 },
  { name: "AMD Radeon RX 7900 XTX 24Go", specs: "Excellente force brute sans compromis", rating: 92 }
];

const RAMS = [
  { name: "32 Go DDR5 Corsair Vengeance RGB @ 6000MHz", specs: "Dual Channel ultra réactif", rating: 90 },
  { name: "64 Go DDR5 G.Skill Trident Z5 @ 6400MHz", specs: "Performance maximale créateur & jeu", rating: 98 },
  { name: "16 Go DDR5 Kingston FURY @ 5200MHz", specs: "Excellent rapport qualité/prix", rating: 70 }
];

const RGB_PRESETS = [
  { name: "Néon Cyberpunk", color: "from-pink-500 to-cyan-500", shadow: "rgba(236,72,153,0.4)", secondary: "rgb(6,182,212)" },
  { name: "Aurore Polaire", color: "from-teal-400 to-indigo-600", shadow: "rgba(20,184,166,0.4)", secondary: "rgb(79,70,229)" },
  { name: "Volcan Rage", color: "from-orange-500 to-red-600", shadow: "rgba(249,115,22,0.4)", secondary: "rgb(220,38,38)" },
  { name: "Émeraude Matrice", color: "from-green-400 to-emerald-700", shadow: "rgba(52,211,153,0.4)", secondary: "rgb(4,120,87)" },
  { name: "Éclipse Solaire", color: "from-yellow-400 to-amber-600", shadow: "rgba(250,204,21,0.3)", secondary: "rgb(217,119,6)" }
];

export default function GamerSetup() {
  const [selectedCpu, setSelectedCpu] = useState(CPUS[0]);
  const [selectedGpu, setSelectedGpu] = useState(GPUS[0]);
  const [selectedRam, setSelectedRam] = useState(RAMS[0]);
  const [rgbPreset, setRgbPreset] = useState(RGB_PRESETS[0]);
  const [isHovered, setIsHovered] = useState(false);

  // Calcule du score de performance globale
  const performanceScore = Math.round((selectedCpu.rating * 0.3) + (selectedGpu.rating * 0.5) + (selectedRam.rating * 0.2));

  return (
    <div id="setup-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Colonne de Gauche : Affichage interactif & image sous lumière RGB */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <div 
          className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 transition-all duration-700"
          style={{
            boxShadow: `0 20px 50px ${rgbPreset.shadow}, 0 0 15px rgba(0, 0, 0, 0.5)`
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Badge d'effet */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-slate-950/80 backend-blur-md px-3 py-1.5 rounded-full border border-pink-500/30 text-xs">
            <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${rgbPreset.color} animate-ping`} />
            <span className="text-slate-200 font-mono text-[11px]">RGB Actif: {rgbPreset.name}</span>
          </div>

          <img 
            src="https://res.cloudinary.com/dvskgpr0q/image/upload/v1779442403/Gamer_RGB_setup_ncxobp.png" 
            alt="My RGB Gaming Setup" 
            referrerPolicy="no-referrer"
            className="w-full h-[380px] sm:h-[450px] object-cover object-center transition-transform duration-1000 ease-out"
            style={{
              transform: isHovered ? 'scale(1.03)' : 'scale(1)',
              filter: `drop-shadow(0 0 10px ${rgbPreset.secondary}33)`
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

          {/* Overlay d'ambiance RGB basé sur le preset */}
          <div 
            className="absolute inset-0 transition-opacity duration-500 mix-blend-color opacity-35"
            style={{
              background: `linear-gradient(to bottom right, ${rgbPreset.secondary}, rgba(15,23,42,0))`
            }}
          />

          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-xl font-bold text-white tracking-tight drop-shadow-md">Mon Sanctuaire Gaming</h3>
            <p className="text-slate-300 text-sm mt-1 drop-shadow-sm">
              Conçu pour l'immersion totale, le streaming intensif et les performances sans aucun ralentissement. 
            </p>
          </div>
        </div>

        {/* Contrôleur d'ambiance RGB */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl">
          <div className="flex items-center gap-2.5 mb-4">
            <Palette className="w-5 h-5 text-pink-400" />
            <h4 className="text-base font-bold text-slate-100 uppercase tracking-wider font-sans text-xs">Profils d'Éclairage RGB</h4>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {RGB_PRESETS.map((preset) => (
              <button
                key={preset.name}
                onClick={() => setRgbPreset(preset)}
                className={`relative flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-350 cursor-pointer overflow-hidden group ${
                  rgbPreset.name === preset.name 
                    ? 'border-indigo-500 bg-indigo-500/10 shadow-[0_4px_12px_rgba(99,102,241,0.15)]' 
                    : 'border-slate-800 bg-slate-950/50 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                {/* Visual Circle Indicator */}
                <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${preset.color} relative shadow-inner mb-1.5`}>
                  {rgbPreset.name === preset.name && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white drop-shadow" />
                    </div>
                  )}
                </div>
                <span className="text-[11px] font-medium text-slate-300 group-hover:text-slate-100 tracking-tight leading-none truncate w-full">
                  {preset.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Colonne de Droite : Configuration de rêve interactive */}
      <div className="lg:col-span-6 flex flex-col gap-6">
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-6 rounded-2xl flex flex-col gap-5">
          <div className="flex justify-between items-center pb-4 border-b border-slate-800/60">
            <div className="flex items-center gap-2.5">
              <Sliders className="w-5 h-5 text-indigo-400" />
              <div>
                <h4 className="text-lg font-bold text-white tracking-tight">Configurateur de Rêve</h4>
                <p className="text-slate-400 text-xs mt-0.5">Associe les pièces idéales du moment</p>
              </div>
            </div>
            {/* Badge de score de performance */}
            <div className="text-right">
              <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block">Gamer Score</span>
              <span className={`text-2xl font-extrabold font-mono tracking-tight bg-gradient-to-r ${rgbPreset.color} bg-clip-text text-transparent`}>
                {performanceScore} %
              </span>
            </div>
          </div>

          {/* Selecteur CPU */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <Cpu className="w-4.5 h-4.5 text-pink-400" />
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Processeur (CPU)</label>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {CPUS.map((cpu) => (
                <div
                  key={cpu.name}
                  onClick={() => setSelectedCpu(cpu)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedCpu.name === cpu.name 
                      ? 'border-indigo-500 bg-indigo-500/5' 
                      : 'border-slate-800/80 bg-slate-950/40 hover:border-slate-700/80 hover:bg-slate-950/70'
                  }`}
                >
                  <div className="flex flex-col gap-0.5 max-w-[85%]">
                    <span className="text-xs font-bold text-slate-100 leading-tight">{cpu.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono leading-none truncate">{cpu.specs}</span>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedCpu.name === cpu.name ? 'border-indigo-500 bg-indigo-500' : 'border-slate-700'
                  }`}>
                    {selectedCpu.name === cpu.name && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selecteur GPU */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <Cpu className="w-4.5 h-4.5 text-cyan-400" />
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Carte Graphique (GPU)</label>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {GPUS.map((gpu) => (
                <div
                  key={gpu.name}
                  onClick={() => setSelectedGpu(gpu)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedGpu.name === gpu.name 
                      ? 'border-indigo-500 bg-indigo-500/5' 
                      : 'border-slate-800/80 bg-slate-950/40 hover:border-slate-700/80 hover:bg-slate-950/70'
                  }`}
                >
                  <div className="flex flex-col gap-0.5 max-w-[85%]">
                    <span className="text-xs font-bold text-slate-100 leading-tight">{gpu.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono leading-none truncate">{gpu.specs}</span>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedGpu.name === gpu.name ? 'border-indigo-500 bg-indigo-500' : 'border-slate-700'
                  }`}>
                    {selectedGpu.name === gpu.name && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selecteur RAM */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <Cpu className="w-4.5 h-4.5 text-teal-400" />
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Mémoire Vive (RAM)</label>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {RAMS.map((ram) => (
                <div
                  key={ram.name}
                  onClick={() => setSelectedRam(ram)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedRam.name === ram.name 
                      ? 'border-indigo-500 bg-indigo-500/5' 
                      : 'border-slate-800/80 bg-slate-950/40 hover:border-slate-700/80 hover:bg-slate-950/70'
                  }`}
                >
                  <div className="flex flex-col gap-0.5 max-w-[85%]">
                    <span className="text-xs font-bold text-slate-100 leading-tight">{ram.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono leading-none truncate">{ram.specs}</span>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedRam.name === ram.name ? 'border-indigo-500 bg-indigo-500' : 'border-slate-700'
                  }`}>
                    {selectedRam.name === ram.name && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panneau de diagnostics & performance */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800/80 p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1 text-center bg-slate-950/30 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Cyberpunk RL</span>
            <span className="text-lg font-black text-rose-400 font-mono">138 FPS</span>
            <span className="text-[9px] text-slate-300">4K Ultra / DLSS On</span>
          </div>
          
          <div className="flex flex-col gap-1 text-center bg-slate-950/30 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Consommation</span>
            <span className="text-lg font-black text-amber-400 font-mono">750 Watts</span>
            <span className="text-[9px] text-slate-300">Alimentation 1000W reco.</span>
          </div>

          <div className="flex flex-col gap-1 text-center bg-slate-950/30 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Refroidissement</span>
            <span className="text-lg font-black text-emerald-400 font-mono">31°C - 65°C</span>
            <span className="text-[9px] text-slate-300">Watercooling AIO optimal</span>
          </div>
        </div>
      </div>
    </div>
  );
}
