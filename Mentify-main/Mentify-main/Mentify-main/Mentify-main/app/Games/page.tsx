"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Gamepad2,
  Brain,
  Smile,
  Target,
  Zap,
  Users,
} from "lucide-react";
import ContentViewer from "@/components/ContentViewer";
import { CONTENT_CATEGORIES } from "@/data/content";

/**
 * Full-featured Games page with 10 interactive mini-games:
 * - Breathing Game
 * - Focus Puzzle (memory match)
 * - Mood Tracker (+simple bar chart)
 * - Meditation Simulator (timed guided steps, voice)
 * - Gratitude Game (enter 3 items, store locally)
 * - Relaxation Music (WebAudio ambient pad)
 * - Emotion Regulation (coping tip generator)
 * - Mind Maze (simple grid path connect)
 * - Team Calmness (share quotes simulator)
 * - Visualization Sandbox (paint a calm scene with gradient + shapes)
 *
 * No external assets required. Uses built-in browser APIs where useful.
 */

export default function Games() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeGame, setActiveGame] = useState<any | null>(null);
  const [gameCategories] = useState(() => [
    { name: "Breathing Game", icon: "🌬️", desc: "Guided breathing patterns to calm your mind." },
    { name: "Focus Puzzle", icon: "🧩", desc: "Enhance focus with timed matching challenges." },
    { name: "Mood Tracker", icon: "📊", desc: "Track and visualize your emotional trends." },
    { name: "Meditation Simulator", icon: "🧘‍♀️", desc: "Experience immersive guided meditation." },
    { name: "Gratitude Game", icon: "💖", desc: "Cultivate positivity through daily gratitude." },
    { name: "Relaxation Music", icon: "🎵", desc: "Warm ambient sound to help you relax." },
    { name: "Emotion Regulation", icon: "💫", desc: "Quick techniques to manage overwhelming feelings." },
    { name: "Mind Maze", icon: "🧠", desc: "Solve a calming path-finding puzzle." },
    { name: "Team Calmness", icon: "👥", desc: "Share and receive short calming prompts." },
    { name: "Visualization Sandbox", icon: "🌈", desc: "Build a peaceful scene to visualize." },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-orange-500 p-3 rounded-full">
              <Gamepad2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Mental Health Games
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Fun and engaging games designed to boost your mood, reduce stress, and improve your mental well-being.
          </p>
        </div>

        {/* Existing Cards (kept for style continuity) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <CardExample
            title="Memory Challenge"
            icon={<Brain className="w-6 h-6 text-blue-600" />}
            subtitle="Improve your focus and memory with fun matching games"
            onPlay={() => setActiveGame({ name: "Focus Puzzle" })}
            gradient="from-blue-500 to-indigo-600"
          />
          <CardExample
            title="Mood Booster"
            icon={<Smile className="w-6 h-6 text-green-600" />}
            subtitle="Interactive activities to lift your spirits and reduce anxiety"
            onPlay={() => setActiveGame({ name: "Emotion Regulation" })}
            gradient="from-green-500 to-teal-600"
          />
          <CardExample
            title="Focus Training"
            icon={<Target className="w-6 h-6 text-purple-600" />}
            subtitle="Enhance your concentration and attention span"
            onPlay={() => setActiveGame({ name: "Breathing Game" })}
            gradient="from-purple-500 to-pink-600"
          />
          <CardExample
            title="Breathing Games"
            icon={<Zap className="w-6 h-6 text-indigo-600" />}
            subtitle="Interactive breathing exercises for stress relief"
            onPlay={() => setActiveGame({ name: "Breathing Game" })}
            gradient="from-indigo-500 to-blue-600"
          />
          <CardExample
            title="Social Connection"
            icon={<Users className="w-6 h-6 text-pink-600" />}
            subtitle="Connect with others through positive gaming experiences"
            onPlay={() => setActiveGame({ name: "Team Calmness" })}
            gradient="from-pink-500 to-rose-600"
          />
          <CardExample
            title="Mindfulness Quest"
            icon={<Brain className="w-6 h-6 text-teal-600" />}
            subtitle="Gamified mindfulness and meditation practices"
            onPlay={() => setActiveGame({ name: "Meditation Simulator" })}
            gradient="from-teal-500 to-cyan-600"
          />
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 text-white mb-8">
          <h2 className="text-2xl font-bold mb-6">How Games Help Mental Health</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Cognitive Benefits</h3>
              <ul className="space-y-2 text-orange-100">
                <li>• Improves memory and concentration</li>
                <li>• Enhances problem-solving skills</li>
                <li>• Boosts creativity and imagination</li>
                <li>• Develops strategic thinking</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Emotional Benefits</h3>
              <ul className="space-y-2 text-orange-100">
                <li>• Reduces stress and anxiety</li>
                <li>• Provides sense of achievement</li>
                <li>• Offers healthy distraction</li>
                <li>• Builds confidence and self-esteem</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Mood Check-In */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Quick Mood Check-In</h2>
          <div className="max-w-2xl mx-auto">
            <p className="text-gray-600 text-center mb-6">
              Take a moment to check in with yourself. How are you feeling right now?
            </p>

            <div className="grid grid-cols-5 gap-4 mb-6">
              {["😢", "😕", "😐", "😊", "😄"].map((emoji, index) => (
                <button
                  key={index}
                  className="text-4xl p-4 rounded-lg border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 hover:scale-110"
                >
                  {emoji}
                </button>
              ))}
            </div>

            <div className="text-center">
              <p className="text-gray-600 mb-4">Select the emoji that best represents your current mood</p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800 text-sm">
                  <strong>Remember:</strong> It's okay to feel any emotion. Acknowledging your feelings is the first step toward emotional well-being.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-8 mb-10">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-2xl mx-auto">
            <p className="text-yellow-800">
              <strong>Play all mini-games:</strong> Click any category card below to open that game's interactive modal.
            </p>
          </div>
        </div>

        {/* Game Categories */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">🎮 Games – 10 Categories for Mental Health</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {gameCategories.map((game, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl hover:scale-105 transition-transform text-left border border-gray-100"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{game.icon}</span>
                  <h3 className="text-lg font-semibold text-gray-800">{game.name}</h3>
                </div>
                <p className="text-sm text-gray-600">{game.desc}</p>
                <button
                  onClick={() => setActiveGame(game)}
                  className="mt-4 bg-gradient-to-r from-orange-400 to-red-500 text-white px-3 py-2 rounded-lg text-sm hover:opacity-90 transition w-full"
                >
                  Play Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal / Active Game */}
      {activeGame && (
        <GameModal onClose={() => setActiveGame(null)} activeGame={activeGame} />
      )}

      {/* ContentViewer preserved for your original categories/modal usage */}
      {selectedCategory && (
        <ContentViewer
          category={CONTENT_CATEGORIES.find(cat => cat.id === selectedCategory)!}
          isOpen={!!selectedCategory}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </div>
  );
}

/* -------------------------
   Small reusable components
   ------------------------- */

function CardExample({
  title,
  subtitle,
  icon,
  onPlay,
  gradient,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onPlay: () => void;
  gradient?: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow">
      <div className="text-center mb-4">
        <div className="bg-blue-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{subtitle}</p>
      </div>
      <button
        onClick={onPlay}
        className={`rounded-lg p-4 text-white text-center w-full ${gradient ?? "bg-gradient-to-r from-blue-500 to-indigo-600"}`}
      >
        Play Now
      </button>
    </div>
  );
}

/* -------------------------
   Modal and Games
   ------------------------- */

function GameModal({ activeGame, onClose }: { activeGame: any; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-3xl w-full relative">
        <button className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-xl" onClick={onClose}>✖</button>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{activeGame.name}</h2>
        <p className="text-gray-600 mb-4">{activeGame.desc}</p>

        <div className="space-y-4">
          {activeGame.name === "Breathing Game" && <BreathingGame />}

          {activeGame.name === "Focus Puzzle" && <FocusPuzzle />}

          {activeGame.name === "Mood Tracker" && <MoodTracker />}

          {activeGame.name === "Meditation Simulator" && <MeditationSimulator />}

          {activeGame.name === "Gratitude Game" && <GratitudeGame />}

          {activeGame.name === "Relaxation Music" && <RelaxationMusic />}

          {activeGame.name === "Emotion Regulation" && <EmotionRegulator />}

          {activeGame.name === "Mind Maze" && <MindMaze />}

          {activeGame.name === "Team Calmness" && <TeamCalmness />}

          {activeGame.name === "Visualization Sandbox" && <VisualizationSandbox />}
        </div>
      </div>
    </div>
  );
}

/* -------------------------
   1) Breathing Game
   ------------------------- */
function BreathingGame() {
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale">("inhale");
  const [running, setRunning] = useState(false);
  const cycleRef = useRef<number | null>(null);

  useEffect(() => {
    if (running) {
      const sequence = [
        { p: "inhale", t: 4000 },
        { p: "hold", t: 2000 },
        { p: "exhale", t: 6000 },
      ];
      let idx = 0;
      const run = () => {
        setPhase(sequence[idx].p as any);
        cycleRef.current = window.setTimeout(() => {
          idx = (idx + 1) % sequence.length;
          run();
        }, sequence[idx].t);
      };
      run();
      return () => {
        if (cycleRef.current) clearTimeout(cycleRef.current);
      };
    }
    // stop cleanup
    return () => {
      if (cycleRef.current) clearTimeout(cycleRef.current);
    };
  }, [running]);

  return (
    <div className="text-center">
      <div className={`mx-auto mb-4 rounded-full flex items-center justify-center transition-all duration-700 ${phase === "inhale" ? "w-48 h-48 bg-blue-100 text-blue-700 scale-110" : phase === "hold" ? "w-36 h-36 bg-yellow-100 text-yellow-700" : "w-28 h-28 bg-indigo-100 text-indigo-700"}`}>
        <div className="text-lg font-semibold">{phase.toUpperCase()}</div>
      </div>
      <div className="flex justify-center gap-3">
        <button onClick={() => setRunning(true)} className="px-4 py-2 bg-green-500 text-white rounded-lg">Start</button>
        <button onClick={() => setRunning(false)} className="px-4 py-2 bg-gray-200 rounded-lg">Stop</button>
      </div>
      <p className="text-sm text-gray-500 mt-3">Follow the circle. Calm breath cycles help reduce stress.</p>
    </div>
  );
}

/* -------------------------
   2) Focus Puzzle (Memory match)
   ------------------------- */
function FocusPuzzle() {
  const icons = useMemo(
    () => ["🍎","🍊","🍋","🍇","🍓","🍉"],
    []
  );
  const [cards, setCards] = useState(() => {
    const doubled = [...icons, ...icons].map((v, i) => ({ id: i, val: v, flipped: false, matched: false }));
    // shuffle
    for (let i = doubled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
    }
    return doubled;
  });
  const [first, setFirst] = useState<number | null>(null);
  const [second, setSecond] = useState<number | null>(null);
  const [disabled, setDisabled] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (first !== null && second !== null) {
      setDisabled(true);
      const a = cards[first], b = cards[second];
      if (a.val === b.val) {
        setCards(prev => prev.map(c => (c.val === a.val ? { ...c, matched: true } : c)));
        resetTurn();
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((c, idx) => idx === first || idx === second ? { ...c, flipped: false } : c));
          resetTurn();
        }, 900);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [second]);

  function resetTurn() {
    setFirst(null);
    setSecond(null);
    setDisabled(false);
    setMoves(m => m + 1);
  }

  function flipCard(i: number) {
    if (disabled) return;
    setCards(prev => prev.map((c, idx) => idx === i ? { ...c, flipped: true } : c));
    if (first === null) setFirst(i);
    else if (first !== null && i !== first) setSecond(i);
  }

  function resetGame() {
    const doubled = [...icons, ...icons].map((v, i) => ({ id: i, val: v, flipped: false, matched: false }));
    for (let i = doubled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
    }
    setCards(doubled);
    setFirst(null); setSecond(null); setMoves(0); setDisabled(false);
  }

  return (
    <div>
      <div className="grid grid-cols-4 gap-3 mb-4">
        {cards.map((c, i) => (
          <button
            key={c.id + "-" + i}
            onClick={() => flipCard(i)}
            className={`h-20 rounded-lg flex items-center justify-center text-2xl border ${c.flipped || c.matched ? "bg-white" : "bg-gray-100"}`}
            disabled={c.flipped || c.matched}
          >
            {c.flipped || c.matched ? c.val : "❓"}
          </button>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-600">Moves: {moves}</p>
        <div className="flex gap-2">
          <button onClick={resetGame} className="px-3 py-1 bg-orange-400 text-white rounded">Reset</button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------
   3) Mood Tracker
   ------------------------- */
function MoodTracker() {
  const saved = typeof window !== "undefined" ? localStorage.getItem("mood_history") : null;
  const [history, setHistory] = useState<number[]>(saved ? JSON.parse(saved) : []);
  const options = [
    {label:'Sad', val:1, emoji:'😢'},
    {label:'Confused', val:2, emoji:'😕'},
    {label:'Okay', val:3, emoji:'😐'},
    {label:'Good', val:4, emoji:'😊'},
    {label:'Great', val:5, emoji:'😄'},
  ];

  useEffect(() => {
    localStorage.setItem("mood_history", JSON.stringify(history));
  }, [history]);

  function add(val:number) {
    const newHist = [...history.slice(-29), val]; // keep last 30
    setHistory(newHist);
  }

  return (
    <div>
      <div className="flex justify-center gap-3 mb-3">
        {options.map(o => (
          <button key={o.val} onClick={() => add(o.val)} className="text-3xl p-2 hover:scale-110 transition">{o.emoji}</button>
        ))}
      </div>

      <div className="mt-3">
        <p className="text-sm text-gray-600 mb-2">Recent mood trend (last {history.length} entries)</p>
        <div className="w-full bg-gray-100 rounded p-3">
          <div className="flex items-end gap-1 h-32">
            {Array.from({length: Math.max(8, history.length || 8)}).map((_, i) => {
              const val = history[i] ?? 0;
              const height = val ? (val / 5) * 100 : 4;
              return <div key={i} className="flex-1 rounded" style={{ height: `${height}%`, background: `linear-gradient(180deg, rgba(255,140,0,0.85), rgba(255,200,100,0.9))` }} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------
   4) Meditation Simulator
   ------------------------- */
function MeditationSimulator() {
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const steps = [
    "Find a comfortable seat and relax your shoulders.",
    "Close your eyes and take a few deep breaths.",
    "Bring attention to your breath — inhale and exhale naturally.",
    "If your mind wanders, gently bring it back to the breath.",
    "Gently open your eyes when you're ready."
  ];
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => {
        setSecondsLeft(s => {
          if (s <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);
            setStepIndex(steps.length - 1);
            return 0;
          }
          return s - 1;
        });
      }, 1000) as unknown as number;
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  function start() {
    setSecondsLeft(60);
    setStepIndex(0);
    setRunning(true);
    // speak first step
    speak(steps[0]);
    // step progression
    let idx = 0;
    const stepTimer = setInterval(() => {
      idx++;
      if (idx < steps.length) {
        setStepIndex(idx);
        speak(steps[idx]);
      } else clearInterval(stepTimer);
    }, 12000);
  }

  function speak(text:string) {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    }
  }

  return (
    <div className="text-center">
      <div className="text-4xl font-mono mb-2">{Math.floor(secondsLeft/60)}:{String(secondsLeft%60).padStart(2, "0")}</div>
      <p className="text-sm text-gray-600 mb-4">{steps[stepIndex]}</p>
      <div className="flex justify-center gap-3">
        <button onClick={start} className="px-4 py-2 bg-indigo-500 text-white rounded">Start 1-min</button>
        <button onClick={() => { setRunning(false); setSecondsLeft(60); }} className="px-4 py-2 bg-gray-200 rounded">Reset</button>
      </div>
    </div>
  );
}

/* -------------------------
   5) Gratitude Game
   ------------------------- */
function GratitudeGame() {
  const [items, setItems] = useState<string[]>(() => {
    try {
      const s = localStorage.getItem("gratitudes");
      return s ? JSON.parse(s) : [];
    } catch { return []; }
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("gratitudes", JSON.stringify(items));
  }, [items]);

  function add() {
    if (!input.trim()) return;
    setItems(prev => [input.trim(), ...prev].slice(0, 30));
    setInput("");
  }

  return (
    <div>
      <p className="text-sm text-gray-600 mb-2">Write something you're grateful for — small or big.</p>
      <div className="flex gap-2 mb-3">
        <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 border rounded px-3 py-2" placeholder="I'm grateful for..." />
        <button onClick={add} className="px-3 py-2 bg-pink-500 text-white rounded">Add</button>
      </div>
      <div className="grid gap-2">
        {items.length === 0 ? <p className="text-sm text-gray-400">No entries yet — try adding one.</p> : items.map((it, i) => <div key={i} className="p-2 bg-yellow-50 rounded border">{it}</div>)}
      </div>
    </div>
  );
}

/* -------------------------
   6) Relaxation Music (WebAudio)
   ------------------------- */
function RelaxationMusic() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const [playing, setPlaying] = useState(false);

  function start() {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current!;
    gainRef.current = ctx.createGain();
    gainRef.current.gain.value = 0.0001;
    gainRef.current.connect(ctx.destination);

    // create two slow oscillators to make a pad
    const o1 = ctx.createOscillator();
    o1.type = "sine";
    o1.frequency.value = 220;
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = 330;

    const f1 = ctx.createGain();
    f1.gain.value = 0.2;
    const f2 = ctx.createGain();
    f2.gain.value = 0.15;

    o1.connect(f1).connect(gainRef.current);
    o2.connect(f2).connect(gainRef.current);

    o1.start();
    o2.start();

    // store a simple reference (we'll stop both)
    oscRef.current = { stop: () => { o1.stop(); o2.stop(); } } as unknown as OscillatorNode;

    // fade in
    gainRef.current.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 2);
    setPlaying(true);
  }

  function stop() {
    const ctx = audioCtxRef.current;
    if (!ctx || !gainRef.current) return;
    gainRef.current.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.5);
    setTimeout(() => {
      try {
        if (oscRef.current && (oscRef.current as any).stop) (oscRef.current as any).stop();
        if (audioCtxRef.current) audioCtxRef.current.close().catch(()=>{});
      } catch {}
      audioCtxRef.current = null;
      gainRef.current = null;
      oscRef.current = null;
      setPlaying(false);
    }, 1600);
  }

  return (
    <div className="text-center">
      <p className="text-sm text-gray-600 mb-3">A gentle ambient pad (synth) created with WebAudio.</p>
      <div className="flex justify-center gap-3">
        <button onClick={start} disabled={playing} className="px-4 py-2 bg-green-500 text-white rounded disabled:opacity-60">Play</button>
        <button onClick={stop} disabled={!playing} className="px-4 py-2 bg-gray-200 rounded disabled:opacity-60">Stop</button>
      </div>
    </div>
  );
}

/* -------------------------
   7) Emotion Regulation (tips)
   ------------------------- */
function EmotionRegulator() {
  const tips = [
    "Take 5 deep breaths (4-4-6 pattern).",
    "Name 3 objects you can see right now.",
    "Progressive muscle relaxation: tense and release each muscle group.",
    "Go for a 5-minute walk to change your environment.",
    "Use the STOP technique: Stop, Take breath, Observe, Proceed."
  ];
  const [tip, setTip] = useState(tips[0]);
  function next() {
    setTip(t => {
      const idx = tips.indexOf(t);
      const nextIdx = (idx + 1) % tips.length;
      return tips[nextIdx];
    });
  }
  return (
    <div className="text-center">
      <p className="text-lg font-medium mb-2">Coping Tip</p>
      <div className="p-4 rounded bg-gray-50 border">{tip}</div>
      <div className="mt-3">
        <button onClick={next} className="px-4 py-2 bg-orange-400 text-white rounded">Next Tip</button>
      </div>
    </div>
  );
}

/* -------------------------
   8) Mind Maze (simple grid path)
   ------------------------- */
function MindMaze() {
  const size = 6;
  const [grid, setGrid] = useState(() => {
    // 0 empty, 1 wall, 2 path visited
    const g = Array.from({ length: size }, () => Array(size).fill(0));
    // create some random walls
    for (let i = 0; i < size * 2; i++) {
      g[Math.floor(Math.random() * size)][Math.floor(Math.random() * size)] = 1;
    }
    // ensure start and end clear
    g[0][0] = 0;
    g[size - 1][size - 1] = 0;
    return g;
  });
  const [pos, setPos] = useState([0, 0]);
  const [finished, setFinished] = useState(false);

  function move(dx: number, dy: number) {
    if (finished) return;
    const nx = pos[0] + dx, ny = pos[1] + dy;
    if (nx < 0 || ny < 0 || nx >= size || ny >= size) return;
    if (grid[nx][ny] === 1) return;
    setPos([nx, ny]);
    setGrid(prev => {
      const copy = prev.map(r => r.slice());
      copy[nx][ny] = 2;
      return copy;
    });
    if (nx === size - 1 && ny === size - 1) setFinished(true);
  }

  function reset() {
    setGrid(prev => prev.map(r => r.map(cell => (Math.random() < 0.2 ? 1 : 0))));
    setPos([0, 0]);
    setFinished(false);
  }

  return (
    <div>
      <div className="grid grid-cols-6 gap-1 mb-3">
        {grid.map((row, rIdx) =>
          row.map((cell, cIdx) => {
            const isPos = pos[0] === rIdx && pos[1] === cIdx;
            const end = rIdx === size - 1 && cIdx === size - 1;
            return (
              <div key={`${rIdx}-${cIdx}`} className={`w-10 h-10 flex items-center justify-center rounded ${cell === 1 ? "bg-gray-700" : cell === 2 ? "bg-green-100" : "bg-white"} ${isPos ? "ring-4 ring-blue-300" : ""} ${end ? "border-2 border-yellow-400" : ""}`}>
                {isPos ? "🙂" : end ? "🏁" : ""}
              </div>
            );
          })
        )}
      </div>

      <div className="flex gap-2 justify-center items-center mb-2">
        <div className="grid grid-cols-3 gap-2">
          <div></div>
          <button onClick={() => move(-1, 0)} className="px-3 py-1 bg-gray-200 rounded">↑</button>
          <div></div>
          <button onClick={() => move(0, -1)} className="px-3 py-1 bg-gray-200 rounded">←</button>
          <div></div>
          <button onClick={() => move(0, 1)} className="px-3 py-1 bg-gray-200 rounded">→</button>
          <div></div>
          <button onClick={() => move(1, 0)} className="px-3 py-1 bg-gray-200 rounded">↓</button>
          <div></div>
        </div>
      </div>

      <div className="flex justify-between">
        <button onClick={reset} className="px-3 py-1 bg-indigo-400 text-white rounded">New Maze</button>
        {finished ? <div className="text-green-600">You reached the end — well done!</div> : <div className="text-gray-600">Reach the flag to finish</div>}
      </div>
    </div>
  );
}

/* -------------------------
   9) Team Calmness (simulate share)
   ------------------------- */
function TeamCalmness() {
  const [messages, setMessages] = useState<string[]>(() => {
    const s = localStorage.getItem("team_calms");
    return s ? JSON.parse(s) : ["Take 3 deep breaths.", "Remember: you are doing your best."];
  });
  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("team_calms", JSON.stringify(messages));
  }, [messages]);

  function send() {
    if (!input.trim()) return;
    setMessages(prev => [input.trim(), ...prev].slice(0, 30));
    setInput("");
  }

  function randomShare() {
    const samples = [
      "Close your eyes for 30 seconds.",
      "Stand up and stretch gently.",
      "Think of one small win today."
    ];
    const pick = samples[Math.floor(Math.random() * samples.length)];
    setMessages(prev => [pick, ...prev].slice(0, 30));
  }

  return (
    <div>
      <div className="mb-2">
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Share a calming prompt..." className="w-full border px-3 py-2 rounded" />
        <div className="flex gap-2 mt-2">
          <button onClick={send} className="px-3 py-1 bg-green-500 text-white rounded">Share</button>
          <button onClick={randomShare} className="px-3 py-1 bg-gray-200 rounded">Add Random</button>
        </div>
      </div>
      <div className="space-y-2 max-h-36 overflow-auto">
        {messages.map((m, i) => <div key={i} className="p-2 bg-blue-50 rounded border">{m}</div>)}
      </div>
    </div>
  );
}

/* -------------------------
   10) Visualization Sandbox
   ------------------------- */
function VisualizationSandbox() {
  const [bg, setBg] = useState("linear-gradient(135deg, #FFEFBA 0%, #FFFFFF 100%)");
  const [shapes, setShapes] = useState<{id:number, x:number, y:number, size:number, color:string}[]>([]);
  const idRef = useRef(1);

  function addShape() {
    const id = idRef.current++;
    setShapes(prev => [{ id, x: 10 + Math.random() * 80, y: 10 + Math.random() * 60, size: 10 + Math.random() * 30, color: ["#7DD3FC","#A7F3D0","#FBCFE8","#FDE68A"][Math.floor(Math.random()*4)] }, ...prev]);
  }

  function clear() { setShapes([]); }

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <select onChange={e => {
          if (e.target.value === "sunset") setBg("linear-gradient(135deg, #FF9A9E 0%, #FAD0C4 100%)");
          if (e.target.value === "ocean") setBg("linear-gradient(135deg, #A8E6CF 0%, #DCEDC2 100%)");
          if (e.target.value === "calm") setBg("linear-gradient(135deg, #FFEFBA 0%, #FFFFFF 100%)");
          if (e.target.value === "night") setBg("linear-gradient(135deg, #cfd9df 0%, #e2ebf0 100%)");
        }} className="border px-2 py-1 rounded">
          <option value="calm">Calm</option>
          <option value="sunset">Sunset</option>
          <option value="ocean">Ocean</option>
          <option value="night">Soft Night</option>
        </select>
        <button onClick={addShape} className="px-3 py-1 bg-pink-400 text-white rounded">Add Shape</button>
        <button onClick={clear} className="px-3 py-1 bg-gray-200 rounded">Clear</button>
      </div>

      <div className="w-full h-48 rounded-lg overflow-hidden border" style={{ background: bg }}>
        <div className="relative w-full h-full">
          {shapes.map(s => (
            <div key={s.id} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size, background: s.color }} className="absolute rounded-full opacity-90 transform -translate-x-1/2 -translate-y-1/2" />
          ))}
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-2">Create a calm scene, imagine you're there for a few breaths.</p>
    </div>
  );
}
