import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Code2, 
  MessageSquare, 
  ChevronRight, 
  Terminal, 
  Sparkles,
  Send,
  CheckCircle2
} from "lucide-react";
import { LESSONS, Lesson } from "./constants";
import CodeEditor from "./components/CodeEditor";

export default function App() {
  const [activeLesson, setActiveLesson] = useState<Lesson>(LESSONS[0]);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: userMsg, 
          context: activeLesson.title 
        }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'ai', content: data.response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "Désolé, j'ai eu un petit problème technique. Peux-tu reformuler ?" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      {/* Sidebar Navigation */}
      <nav className="w-80 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-2xl font-bold flex items-center gap-2 text-indigo-600">
            <Code2 className="w-8 h-8" />
            PyCoach
          </h1>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">Cours débutant</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {LESSONS.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => setActiveLesson(lesson)}
              className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between group ${
                activeLesson.id === lesson.id 
                ? "bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200" 
                : "hover:bg-slate-50 text-slate-600"
              }`}
            >
              <div>
                <h3 className="font-medium">{lesson.title}</h3>
                <p className="text-xs opacity-70 line-clamp-1">{lesson.description}</p>
              </div>
              <ChevronRight className={`w-4 h-4 transition-transform ${activeLesson.id === lesson.id ? "translate-x-1" : "opacity-0 group-hover:opacity-100"}`} />
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
             <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">Python 3.x</span>
             <h2 className="font-semibold text-slate-700">{activeLesson.title}</h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Progression sauvegardée
          </div>
        </header>

        {/* Content Tabs/Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
          <div className="max-w-4xl mx-auto space-y-8">
            <motion.section 
              key={activeLesson.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-indigo-600 p-3 rounded-xl text-white">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">Leçon : {activeLesson.title}</h3>
                  <p className="text-slate-600 mt-2 text-lg leading-relaxed">{activeLesson.explanation}</p>
                </div>
              </div>

              <div className="mt-8">
                <CodeEditor initialCode={activeLesson.code} lessonId={activeLesson.id} />
              </div>

              <div className="mt-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <p className="text-sm text-emerald-800">
                  <strong>Astuce :</strong> Essayez de changer le nom des variables pour voir comment Python réagit !
                </p>
              </div>
            </motion.section>
          </div>
        </div>
      </main>

      {/* AI Assistant Panel */}
      <aside className="w-96 bg-white border-l border-slate-200 flex flex-col h-screen shrink-0 hidden lg:flex">
        <div className="p-6 border-b border-slate-100 bg-indigo-600 text-white">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold">Tuteur IA</h3>
              <p className="text-[10px] uppercase tracking-widest opacity-80 font-bold">En ligne • Prêt à aider</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence>
            {messages.length === 0 && (
              <div className="text-center py-12 px-6">
                <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-indigo-300" />
                </div>
                <p className="text-slate-400 text-sm italic">
                  Pose-moi n'importe quelle question sur Python, comme "C'est quoi un tuple ?" ou "Pourquoi l'indentation est importante ?"
                </p>
              </div>
            )}
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: m.role === 'user' ? 10 : -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none' 
                  : 'bg-slate-100 text-slate-700 rounded-tl-none'
                }`}>
                  {m.content}
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-100 p-3 rounded-2xl rounded-tl-none animate-pulse text-xs text-slate-400">
                  L'IA réfléchit...
                </div>
              </div>
            )}
          </AnimatePresence>
          <div ref={chatEndRef} />
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <div className="relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Posez une question..."
              className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm text-sm"
            />
            <button 
              onClick={handleSendMessage}
              className="absolute right-2 top-2 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
