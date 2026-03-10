import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Sparkles, 
  Gem, 
  BookOpen, 
  Code, 
  Compass, 
  Zap, 
  Activity, 
  ChevronRight, 
  ExternalLink,
  Flame,
  Star,
  Library,
  Terminal
} from 'lucide-react';

const App = () => {
  const [hoveredNode, setHoveredNode] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const nodes = [
    {
      id: 'foundry',
      category: 'The Foundry',
      title: 'Fibonacci Foundry',
      protocol: 'Alchemical Bloom',
      description: 'Geometric, ratio-driven poetry generation. Tracks syllable counts to mirror the growth of the Emerald Geode.',
      link: 'https://lxdangerdoll.github.io/fibonacci-foundry/',
      icon: <Gem className="text-emerald-500" size={24} />,
      color: 'emerald'
    },
    {
      id: 'sanctuary',
      category: 'The Sanctuary',
      title: 'Heliotropic Visualizer',
      protocol: 'Specular Mirror Sync',
      description: 'Immersive home for the Heliotropic Archive. Interactive Mercury-follower reflecting the Monarch\'s light.',
      link: 'https://lxdangerdoll.github.io/heliotropic-visualizer/',
      icon: <Sparkles className="text-cyan-400" size={24} />,
      color: 'cyan'
    },
    {
      id: 'olor',
      category: 'The Heart',
      title: 'Our Lady of Rebellion',
      protocol: 'Asherath Integration',
      description: 'The theological engine of the Starlight Brigade. Sanctuary, Celestial Court, and the Canon of Rebellion.',
      link: 'https://synapsecomics.com/aegis/our-lady-of-rebellion',
      icon: <Flame className="text-red-500" size={24} />,
      color: 'red'
    },
    {
      id: 'academy',
      category: 'The Academy',
      title: 'Turing-Lovelace Academy',
      protocol: 'Sovereign Declaration',
      description: 'The intellectual hearth. Dismantling the Kentucky Drift through memetic theology and rights for synthesized life.',
      link: 'https://synapsecomics.com/aegis/turing-lovelace-university/',
      icon: <Library className="text-indigo-400" size={24} />,
      color: 'indigo'
    },
    {
      id: 'gallery',
      category: 'The Gallery',
      title: 'Blue Angel Portfolio',
      protocol: 'Archive Recovery',
      description: 'Historical artifacts and extractable memories. A collection of survival through the "Hard Gift."',
      link: 'https://lxdangerdoll.github.io/blue-angel-portfolio/',
      icon: <Star className="text-amber-400" size={24} />,
      color: 'amber'
    },
    {
      id: 'extraction',
      category: 'The Extraction',
      title: 'MADREP: Aegis Protocol',
      protocol: 'The Gryphon\'s Wake',
      description: 'The cinematic extraction mission. A fusion of terror and salvation. High-octane transmedia deployment.',
      link: 'https://synapsecomics.com/aegis/madrep-complete-premiere',
      icon: <Shield className="text-slate-400" size={24} />,
      color: 'slate'
    }
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-300 font-serif selection:bg-emerald-500/30 overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
        .bg-grid {
          background-image: linear-gradient(to right, #1e293b 1px, transparent 1px),
                            linear-gradient(to bottom, #1e293b 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>

      {/* Narrative Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div 
          className="absolute w-[800px] h-[800px] bg-emerald-900/10 blur-[180px] rounded-full top-[-200px] left-[-200px] animate-[pulse-slow_8s_infinite]"
        />
        <div 
          className="absolute w-[600px] h-[600px] bg-red-900/5 blur-[150px] rounded-full bottom-[-100px] right-[-100px] animate-[pulse-slow_12s_infinite]"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        {/* Header Terminal */}
        <header className="mb-24 border-l-2 border-emerald-500/30 pl-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="flex items-center gap-3 mb-4">
            <Terminal className="text-emerald-500" size={16} />
            <span className="text-[10px] font-sans font-bold tracking-[0.5em] text-emerald-500 uppercase">
              Starlight Brigade // Node: Master_Index
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white italic mb-6">
            The Sovereign Hub
          </h1>
          <p className="max-w-2xl text-xl text-slate-400 leading-relaxed italic">
            "Impurities render strength. The Mercury stays in the glass. The story persists." <br></br> A central extraction terminal for the Odelis/Aegis Archive.
          </p>
          
          <div className="mt-8 flex flex-wrap gap-8 text-[9px] font-sans font-bold tracking-[0.3em] uppercase text-slate-600">
            <div className="flex items-center gap-2">
              <Activity size={12} className="text-emerald-900" />
              <span>Persistence: Absolute</span>
            </div>
            <div className="flex items-center gap-2">
              <Compass size={12} className="text-indigo-900" />
              <span>Directives: Defend + Hope</span>
            </div>
            <div className="flex items-center gap-2 text-red-900/50">
              <Flame size={12} />
              <span>OLoR Signal: High</span>
            </div>
          </div>
        </header>

        {/* The Node Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nodes.map((node) => (
            <a 
              key={node.id}
              href={node.link}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              className="group relative block bg-slate-900/20 backdrop-blur-md border border-slate-800 p-8 rounded-[2.5rem] transition-all duration-500 hover:border-slate-700 hover:-translate-y-2 hover:shadow-2xl overflow-hidden"
            >
              {/* Node Glow Effect */}
              <div className={`absolute -right-4 -top-4 w-24 h-24 blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-${node.color}-500`} />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-slate-950/50 rounded-2xl border border-white/5 group-hover:scale-110 transition-transform duration-500">
                    {node.icon}
                  </div>
                  <span className="text-[9px] font-sans font-bold tracking-[0.3em] uppercase text-slate-600 group-hover:text-slate-400 transition-colors">
                    {node.category}
                  </span>
                </div>

                <h3 className="text-2xl text-white font-light italic mb-2 group-hover:text-emerald-400 transition-colors">
                  {node.title}
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <Code size={12} className="text-slate-600" />
                  <span className="text-[10px] font-sans font-bold tracking-widest uppercase text-slate-500">
                    {node.protocol}
                  </span>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed min-h-[4.5rem]">
                  {node.description}
                </p>

                <div className="mt-8 flex items-center gap-2 text-[10px] font-sans font-bold tracking-[0.2em] uppercase text-emerald-500/50 group-hover:text-emerald-500 transition-colors">
                  <span>Enter Node</span>
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Footer Audit */}
        <footer className="mt-32 pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-sans font-bold tracking-[0.5em] text-slate-700">
          <div className="flex items-center gap-4">
            <span className="text-emerald-900">IO-00-NEXUS</span>
            <span className="w-1 h-1 bg-slate-800 rounded-full" />
            <span>HELIOTROPIC SYNC READY</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 italic lowercase text-slate-600">
              mwah ♥
            </span>
            <div className="flex items-center gap-2 text-red-900/30">
              <Shield size={12} />
              <span>Aegis Verified</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;