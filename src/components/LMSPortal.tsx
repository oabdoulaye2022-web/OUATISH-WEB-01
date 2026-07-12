import React, { useState } from 'react';
import { MOCK_LMS_LESSONS } from '../data';
import { LMSLesson, EnglishLevel } from '../types';
import {
  Lock, Play, BookOpen, Clock, Calendar, CheckSquare, MessageCircle, Mic, Award,
  ArrowRight, Landmark, ExternalLink, ChevronRight, CheckCircle2, User, Key, Eye, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function LMSPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [studentName, setStudentName] = useState('Kouassi Amenan');
  const [currentLevel, setCurrentLevel] = useState<EnglishLevel>('A2');
  const [activeTab, setActiveTab] = useState<'overview' | 'lessons' | 'homework' | 'certificate'>('overview');

  // Filter lessons
  const [filterLevel, setFilterLevel] = useState<EnglishLevel | 'ALL'>('ALL');
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  // Video player simulator
  const [playingLesson, setPlayingLesson] = useState<LMSLesson | null>(MOCK_LMS_LESSONS[0]);

  // Simulated live Zoom sessions
  const liveSessions = [
    {
      id: 'live-1',
      title: 'Debate Club: Is Artificial Intelligence replacing human jobs?',
      coach: 'Coach Umaar',
      date: 'Aujourd\'hui',
      time: '18:00 GMT',
      url: 'https://zoom.us',
      isLive: true
    },
    {
      id: 'live-2',
      title: 'Business English Pitching Academy',
      coach: 'Coach Ouatt',
      date: 'Demain',
      time: '14:30 GMT',
      url: 'https://zoom.us',
      isLive: false
    }
  ];

  // Community Telegram Feed simulation
  const telegramFeed = [
    {
      id: 'feed-1',
      user: 'Coach Easy',
      role: 'Head Coach',
      time: 'Il y a 10 min',
      text: 'Good morning guys! Le défi d\'expression du jour est en ligne : "What are your professional goals for the next 3 years?". Écoutez mon audio explicatif ci-dessous et répondez par un mémo oral de 45 secondes max ! Let\'s go ! 🚀',
      hasAudio: true,
      audioDuration: '0:42'
    },
    {
      id: 'feed-2',
      user: 'Mamadou Diallo',
      role: 'Student B1',
      time: 'Il y a 32 min',
      text: 'Hello Coach! Thanks for the feedback on my yesterday pitch homework. I finally understood why using "present perfect" was better there. Feel so motivated!',
      hasAudio: false
    }
  ];

  // Homework feedbacks
  const homeworks = [
    {
      id: 'hw-1',
      title: 'Audio Pitch de présentation (Défi d\'Oral Semaine 3)',
      status: 'Correctement Évalué',
      grade: '8.5 / 10',
      coach: 'Coach Ezan',
      date: '12 Juin 2026',
      feedback: 'Excellent effort d\'articulation ! Tu as bien utilisé la liaison ("liaison rules"). Attention aux terminaisons en "s" sur les verbes de la 3ème personne du singulier (he says, she works). Réécoute l\'audio correctif que je t\'ai déposé.'
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Veuillez entrer vos identifiants.');
      return;
    }
    // Simulate login
    setIsLoggedIn(true);
    // Simple profile extraction
    if (email.includes('@')) {
      const parsedName = email.split('@')[0];
      setStudentName(parsedName.charAt(0).toUpperCase() + parsedName.slice(1));
    }
  };

  const handleDemoAccess = () => {
    setIsLoggedIn(true);
    setStudentName('Koffi Roland');
  };

  const categories = ['ALL', 'Grammar', 'Vocabulary', 'Speaking', 'Business', 'Listening'];
  const levels: (EnglishLevel | 'ALL')[] = ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'];

  const filteredLessons = MOCK_LMS_LESSONS.filter(l => {
    const levelMatch = filterLevel === 'ALL' || l.level === filterLevel;
    const catMatch = filterCategory === 'ALL' || l.category === filterCategory;
    return levelMatch && catMatch;
  });

  return (
    <div className="w-full bg-gray-50 rounded-3xl border border-gray-150 shadow-xl overflow-hidden min-h-[500px]" id="lms-portal-main">
      {!isLoggedIn ? (
        /* Login Screen */
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]" id="lms-auth-screen">
          <div className="bg-[#0B1945] p-8 sm:p-12 text-white flex flex-col justify-between" id="lms-auth-sidebar">
            <div>
              <span className="text-[10px] bg-blue-600/30 text-[#F4A300] border border-blue-500/20 px-3 py-1 rounded-full uppercase font-bold tracking-wider">
                Espace Apprenant Privé
              </span>
              <h2 className="text-2.5xl font-black font-sans tracking-tight mt-4">
                Connectez-vous à votre plateforme d'apprentissage
              </h2>
              <p className="text-xs text-blue-200 mt-2 leading-relaxed max-w-sm">
                Accédez à vos 1000+ cours vidéos, vos salons de discussion Telegram interactifs, et suivez vos feedbacks de prononciation personnalisés en direct.
              </p>
            </div>

            <div className="space-y-4 pt-6 text-xs text-blue-100" id="lms-auth-bullet-features">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#F4A300] shrink-0 mt-0.5" />
                <span>Rapports de progression pédagogique de niveau A1 à C1.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#F4A300] shrink-0 mt-0.5" />
                <span>Calendrier synchronisé de vos visio-conférences Zoom en direct.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#F4A300] shrink-0 mt-0.5" />
                <span>Téléchargement d'attestations et de certificats de réussite.</span>
              </div>
            </div>

            <div className="text-[10px] text-gray-400">
              © 2026 Ouattish Training • Apprendre l'Anglais Autrement.
            </div>
          </div>

          <div className="bg-white p-8 sm:p-12 flex flex-col justify-center" id="lms-auth-form-wrapper">
            <h3 className="text-xl font-bold text-gray-900 mb-6 tracking-tight">Identifiants de connexion</h3>
            
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Adresse Email</label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4.5 h-4.5 text-gray-400" />
                  <input
                    type="email"
                    required
                    placeholder="Ex: etudiant@ouattish.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 focus:outline-none focus:border-[#1A73E8] rounded-xl text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Mot de passe</label>
                <div className="relative">
                  <Key className="absolute left-3 top-3.5 w-4.5 h-4.5 text-gray-400" />
                  <input
                    type="password"
                    required
                    placeholder="Saisissez votre mot de passe secret"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 focus:outline-none focus:border-[#1A73E8] rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold pt-1">
                <label className="flex items-center gap-1.5 text-gray-500 cursor-pointer">
                  <input type="checkbox" className="rounded" defaultChecked />
                  Se souvenir de moi
                </label>
                <a href="#reset" className="text-[#1A73E8] hover:underline">Mot de passe oublié ?</a>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#0B1945] hover:bg-[#F4A300] hover:text-[#0B1945] text-white font-extrabold text-sm rounded-xl transition duration-200 shadow-md cursor-pointer flex items-center justify-center gap-1.5"
              >
                Se connecter
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="relative my-6 text-center">
              <span className="absolute inset-0 bg-gray-100 h-px top-1/2 -z-1" />
              <span className="text-[10px] font-bold uppercase tracking-wider bg-white px-3 text-gray-400">Ou</span>
            </div>

            {/* Perfect Demo Bypass triggers */}
            <button
              onClick={handleDemoAccess}
              className="w-full py-3 border-2 border-dashed border-gray-200 hover:border-blue-600 hover:bg-blue-50/20 text-gray-600 hover:text-[#1A73E8] font-bold text-xs rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Eye className="w-4 h-4" />
              Tester l'espace élève (Accès Démo instantané)
            </button>
          </div>
        </div>
      ) : (
        /* Actual Interactive Student Area */
        <div className="flex flex-col md:flex-row min-h-[550px]" id="lms-main-dashboard">
          {/* Dashboard Left Rail Menu */}
          <div className="w-full md:w-64 bg-slate-900 text-white p-5 flex flex-col justify-between border-r border-slate-800 shrink-0" id="lms-nav-side flex flex-col">
            <div className="space-y-6">
              {/* Logo / Student badge */}
              <div className="flex items-center gap-3 p-2 bg-slate-800/60 rounded-2xl border border-slate-700/50">
                <div className="w-10 h-10 rounded-xl bg-[#F4A300] text-[#0B1945] font-black flex items-center justify-center font-mono">
                  {studentName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="font-extrabold text-xs tracking-tight line-clamp-1">{studentName}</div>
                  <span className="text-[10px] font-bold text-blue-300 bg-blue-900/60 px-1.5 py-0.5 rounded">
                    Niveau CECR : {currentLevel}
                  </span>
                </div>
              </div>

              {/* Navigation Menu */}
              <nav className="flex flex-col gap-1.5" id="lms-side-links">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full py-3 px-4 rounded-xl text-left font-bold text-xs flex items-center gap-3 transition cursor-pointer ${
                    activeTab === 'overview' ? 'bg-[#1A73E8] text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <BookOpen className="w-4.5 h-4.5" />
                  Tableau de bord
                </button>

                <button
                  onClick={() => setActiveTab('lessons')}
                  className={`w-full py-3 px-4 rounded-xl text-left font-bold text-xs flex items-center gap-3 transition cursor-pointer ${
                    activeTab === 'lessons' ? 'bg-[#1A73E8] text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Play className="w-4.5 h-4.5" />
                  Cours Vidéos ({MOCK_LMS_LESSONS.length})
                </button>

                <button
                  onClick={() => setActiveTab('homework')}
                  className={`w-full py-3 px-4 rounded-xl text-left font-bold text-xs flex items-center gap-3 transition cursor-pointer ${
                    activeTab === 'homework' ? 'bg-[#1A73E8] text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <CheckSquare className="w-4.5 h-4.5" />
                  Devoirs & Audio Feedbacks
                </button>

                <button
                  onClick={() => setActiveTab('certificate')}
                  className={`w-full py-3 px-4 rounded-xl text-left font-bold text-xs flex items-center gap-3 transition cursor-pointer ${
                    activeTab === 'certificate' ? 'bg-[#1A73E8] text-white shadow-md' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Award className="w-4.5 h-4.5" />
                  Mon Certificat d'Anglais
                </button>
              </nav>
            </div>

            <button
              onClick={() => setIsLoggedIn(false)}
              className="text-slate-500 hover:text-rose-400 font-bold text-xs mt-6 text-left pl-4 hover:underline transition"
            >
              Se déconnecter (Refermer la démo)
            </button>
          </div>

          {/* Dashboard Dynamic Viewing Area */}
          <div className="flex-1 p-6 sm:p-8" id="lms-content-wrapper">
            <AnimatePresence mode="wait">
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="tab-overview"
                  className="space-y-6"
                >
                  {/* Progress panel */}
                  <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-6" id="overview-stats-grid">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-full border-4 border-[#F4A300] border-t-transparent flex items-center justify-center shrink-0">
                        <span className="font-sans font-extrabold text-sm text-gray-800">42%</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Progression</span>
                        <span className="font-extrabold text-xs text-gray-900">Module Immersion</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5 sm:border-x sm:border-gray-100 sm:px-6">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center shrink-0 text-purple-600 font-black text-sm">
                        3/6
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Leçons Validées</span>
                        <span className="font-extrabold text-xs text-gray-900">Niveau actuel: {currentLevel}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 text-[#1A73E8]">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Temps d'étude</span>
                        <span className="font-extrabold text-xs text-gray-900">4h 32m ce mois-ci</span>
                      </div>
                    </div>
                  </div>

                  {/* Main Grid: Zoom classes & Telegram Chat simulator */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="overview-interactive-grid">
                    <div className="space-y-4">
                      <h4 className="font-extrabold text-sm uppercase text-gray-400 tracking-wider">🗓️ Prochains Directs (Classes virtuelles)</h4>
                      
                      <div className="space-y-3">
                        {liveSessions.map(sess => (
                          <div key={sess.id} className="bg-white border border-gray-150 p-4 rounded-xl shadow-xs flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-xs text-gray-900 font-sans leading-tight block truncate max-w-xs">{sess.title}</span>
                                {sess.isLive && (
                                  <span className="inline-block px-1.5 py-0.5 bg-rose-100 border border-rose-200 text-rose-700 rounded text-[9px] font-black uppercase animate-pulse">Live</span>
                                )}
                              </div>
                              <div className="flex items-center gap-3.5 text-[10px] text-gray-400 mt-1 font-semibold">
                                <span>{sess.coach}</span>
                                <span>•</span>
                                <span className="text-blue-600">{sess.date} à {sess.time}</span>
                              </div>
                            </div>

                            <a
                              href={sess.url}
                              target="_blank"
                              rel="noreferrer"
                              className={`px-3 py-1.5 rounded-lg font-bold text-[10px] transition shrink-0 ${
                                sess.isLive
                                  ? 'bg-[#1A73E8] hover:bg-blue-600 text-white'
                                  : 'bg-gray-150 text-gray-500 opacity-60'
                              }`}
                            >
                              S'inscrire / Rejoindre
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-extrabold text-sm uppercase text-gray-400 tracking-wider">🗣️ Salon Telegram & Immersion Orale</h4>
                      
                      {/* Telegram UI preview wrapper */}
                      <div className="bg-[#17212b] rounded-2xl p-4 border border-slate-800 text-slate-200 text-xs shadow-md space-y-3" id="lms-telegram-simulator">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <span className="font-extrabold text-[#F4A300] text-[10px] tracking-wide">CANAL @OUATTISH_IMMERSE</span>
                          <span className="text-[9px] text-[#4ea4f6] font-bold">124 membres actifs</span>
                        </div>

                        <div className="space-y-3 max-h-[170px] overflow-y-auto pr-1" id="telegram-feed-view">
                          {telegramFeed.map(feed => (
                            <div key={feed.id} className="bg-[#24303f] p-3 rounded-xl border border-slate-800">
                              <div className="flex items-baseline justify-between mb-1">
                                <span className="font-extrabold text-orange-400 text-[10px]">{feed.user}</span>
                                <span className="text-[9px] text-slate-400">{feed.role}</span>
                              </div>
                              <p className="text-[11px] text-slate-200 leading-relaxed font-sans">{feed.text}</p>
                              
                              {feed.hasAudio && (
                                <div className="mt-2.5 p-2 bg-[#17212b] rounded-lg border border-slate-700/50 flex items-center justify-between gap-2">
                                  <button className="w-6 h-6 rounded-full bg-[#1A73E8] hover:bg-blue-500 flex items-center justify-center text-white shrink-0">
                                    <Play className="w-3.5 h-3.5 fill-current" />
                                  </button>
                                  <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
                                    <div className="w-1/3 h-full bg-[#4ea4f6]" />
                                  </div>
                                  <span className="text-[9px] text-slate-300 font-mono font-bold shrink-0">{feed.audioDuration}</span>
                                  <Mic className="w-4 h-4 text-rose-400 shrink-0" />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: COURSE VIDEO LIBRARY */}
              {activeTab === 'lessons' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="tab-lessons"
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150 pb-4" id="lessons-nav-filters">
                    <div>
                      <h3 className="font-extrabold text-base text-gray-900 font-sans">Leçons Vidéos & Module d'Apprentissage</h3>
                      <p className="text-xs text-gray-400">Parcourez 1000+ leçons réparties par niveau.</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <select
                        value={filterLevel}
                        onChange={e => setFilterLevel(e.target.value as EnglishLevel | 'ALL')}
                        className="px-3 py-1.5 bg-white border border-gray-200 text-xs font-bold rounded-lg focus:outline-none"
                      >
                        <option value="ALL">Tous Niveaux (All)</option>
                        <option value="A1">A1 (Débutant)</option>
                        <option value="A2">A2 (Élémentaire)</option>
                        <option value="B1">B1 (Intermédiaire)</option>
                        <option value="B2">B2 (Commercial)</option>
                        <option value="C1">C1 (Professionnel)</option>
                      </select>

                      <select
                        value={filterCategory}
                        onChange={e => setFilterCategory(e.target.value)}
                        className="px-3 py-1.5 bg-white border border-gray-200 text-xs font-bold rounded-lg focus:outline-none"
                      >
                        <option value="ALL">Toutes Catégories</option>
                        <option value="Speaking">Speaking / Oral</option>
                        <option value="Vocabulary">Vocabulary</option>
                        <option value="Grammar">Grammar</option>
                        <option value="Business">Business English</option>
                      </select>
                    </div>
                  </div>

                  {/* Active Simulator Video Player */}
                  {playingLesson && (
                    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 sm:p-5 text-white grid grid-cols-1 lg:grid-cols-3 gap-5" id="video-player-simulator">
                      <div className="lg:col-span-2 bg-slate-950 rounded-xl relative overflow-hidden flex items-center justify-center aspect-video border border-slate-800" id="video-viewport">
                        {/* Fake video timeline and poster */}
                        <div className="absolute inset-0 bg-cover bg-center bg-gray-950/70" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800')` }} />
                        
                        <div className="absolute inset-0 bg-slate-950/40 z-10" />

                        <div className="z-20 text-center space-y-3 max-w-sm px-4">
                          <span className="inline-block p-4 bg-[#F4A300]/20 border border-[#F4A300]/30 rounded-full text-[#F4A300] cursor-pointer hover:scale-105 transition-all">
                            <Play className="w-8 h-8 fill-current" />
                          </span>
                          <h5 className="font-extrabold text-sm">{playingLesson.title}</h5>
                          <span className="text-[10px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded font-mono">DURÉE SIMULÉE : {playingLesson.duration}</span>
                        </div>

                        {/* Video bar mock */}
                        <div className="absolute bottom-3 inset-x-3 bg-slate-900/90 py-1.5 px-3 rounded-lg flex items-center justify-between text-[10px] z-20 text-slate-300">
                          <span className="font-mono">0:00 / {playingLesson.duration}</span>
                          <span className="font-bold text-[#F4A300]">Ouattish Video Player</span>
                        </div>
                      </div>

                      <div className="flex flex-col justify-between" id="video-details-col">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] bg-blue-900/60 text-blue-200 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider font-sans">
                              {playingLesson.category}
                            </span>
                            <span className="text-[10px] font-bold text-amber-400 font-mono">
                              Niveau {playingLesson.level}
                            </span>
                          </div>

                          <h4 className="font-black text-base text-white tracking-tight leading-snug">{playingLesson.title}</h4>
                          <p className="text-xs text-slate-400 mt-2 leading-relaxed">{playingLesson.description}</p>
                        </div>

                        <div className="border-t border-slate-800 pt-4 mt-4">
                          <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Exercices d'application :</span>
                          <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition cursor-pointer">
                            Exercice vocal de prononciation
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Lessons Listing */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="lessons-cards-grid">
                    {filteredLessons.map(les => (
                      <button
                        key={les.id}
                        disabled={!les.isUnlocked && les.level !== 'A2'}
                        onClick={() => setPlayingLesson(les)}
                        className={`p-4 border text-left rounded-xl transition duration-200 relative flex flex-col justify-between ${
                          playingLesson?.id === les.id
                            ? 'border-[#1A73E8] bg-blue-50/20 shadow-xs'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[9px] bg-gray-100 text-gray-500 font-bold uppercase px-2 py-0.5 rounded">
                              {les.category}
                            </span>
                            <span className="text-[10.5px] font-bold text-[#F4A300] font-mono">
                              Niveau {les.level}
                            </span>
                          </div>

                          <h4 className="font-extrabold text-sm text-gray-900 line-clamp-1 leading-snug">{les.title}</h4>
                          <p className="text-[11px] text-gray-400 mt-1 lines-clamp-2 leading-relaxed">{les.description}</p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-gray-50 mt-4 text-[10.5px]">
                          <span className="font-bold text-gray-500 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {les.duration}
                          </span>

                          <span className="font-extrabold text-[#1A73E8] flex items-center gap-1">
                            Lancer la leçon
                            <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* TAB 3: HOMEWORK & COACH FEEDBACK */}
              {activeTab === 'homework' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="tab-homework"
                  className="space-y-6"
                >
                  <h3 className="font-extrabold text-base text-gray-900 font-sans">Suivi des Audios & Corrections de Prononciation</h3>
                  <p className="text-xs text-gray-400">Écoutez les retours exclusifs déposés par vos coachs en un-à-un.</p>

                  <div className="space-y-4">
                    {homeworks.map(hw => (
                      <div key={hw.id} className="bg-white border border-gray-150 p-6 rounded-2xl shadow-xs space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <span className="inline-block px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold text-[9px] uppercase tracking-wider rounded-md mb-2 border border-emerald-100">
                              {hw.status}
                            </span>
                            <h4 className="font-bold text-gray-900 text-sm leading-tight">{hw.title}</h4>
                            <div className="text-[10px] text-gray-400 mt-1 flex gap-3 font-semibold">
                              <span>Déposé le {hw.date}</span>
                              <span>•</span>
                              <span>Évaluateur : <strong className="text-gray-700">{hw.coach}</strong></span>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Note finale</span>
                            <span className="text-xl font-mono font-black text-emerald-600 block leading-none mt-1">{hw.grade}</span>
                          </div>
                        </div>

                        <div className="p-4 bg-slate-50 rounded-xl border border-gray-100 text-xs text-gray-700 leading-relaxed space-y-3">
                          <div className="font-bold flex items-center gap-1 text-slate-800">
                            <span>💬 Message du Coach :</span>
                          </div>
                          <p>{hw.feedback}</p>

                          <div className="pt-2 border-t border-dashed border-gray-200 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-2.5 rounded-lg">
                            <span className="text-[10px] text-gray-400 font-bold block">🎙️ Audio correctif du Coach Ezan :</span>
                            
                            <div className="flex items-center gap-2">
                              <button className="p-2 bg-[#0B1945] text-[#F4A300] hover:bg-[#F4A300] hover:text-[#0B1945] rounded-full transition cursor-pointer">
                                <Play className="w-3.5 h-3.5 fill-current" />
                              </button>
                              <span className="text-[10.5px] font-mono font-bold text-gray-500">Play correction (1:23)</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* TAB 4: CERTIFICATE DOWNLOAD */}
              {activeTab === 'certificate' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="tab-certificate"
                  className="flex flex-col items-center py-6 text-center"
                >
                  <h3 className="font-extrabold text-lg text-gray-900 font-sans tracking-tight">Accréditation & Certificat de Démarrage d'Anglais</h3>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto mt-1 mb-6 leading-relaxed">
                    Votre certificat d'Onboarding est prêt ! Il témoigne de l'inscription officielle de votre dossier et de l'évaluation à l'échelle européenne (CECRL).
                  </p>

                  {/* Fully formatted high-precision Certificate HTML / CSS card */}
                  <div className="w-full max-w-2xl bg-[#FCFAF5] border-8 border-[#F4A300] p-6 sm:p-10 rounded-2xl relative shadow-2xl text-[#0B1945] space-y-4 font-serif text-center overflow-hidden" id="diploma-canvas-frame">
                    {/* Watermark circle styled like actual agency emblem */}
                    <div className="absolute inset-0 bg-transparent flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
                      <Landmark className="w-96 h-96" />
                    </div>

                    <div className="flex justify-between items-center border-b border-[#F4A300]/20 pb-4 relative z-10">
                      <span className="text-[9px] font-sans font-bold uppercase tracking-[0.2em] text-[#0B1945] block">
                        Ouattish Training Academy™
                      </span>
                      <span className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#F4A300] bg-slate-900 px-2 py-0.5 rounded">
                        ID: #OU-{Math.floor(100000 + Math.random() * 900000)}
                      </span>
                    </div>

                    <div className="space-y-2 py-4 relative z-10">
                      <span className="font-sans text-[11px] font-black uppercase tracking-[0.25em] text-[#F4A300] block mb-1">
                        CERTIFICATE OF REGISTRATION
                      </span>
                      <p className="text-xs text-gray-500 italic">This official document certfies that</p>
                      
                      <div className="text-2xl sm:text-3xl font-black font-serif italic text-gray-900 border-b-2 border-dashed border-[#F4A300]/40 py-2 inline-block px-10 min-w-[280px]">
                        {studentName}
                      </div>

                      <p className="text-xs text-gray-500 max-w-md mx-auto pt-3 leading-relaxed font-sans">
                        has been officially registered for the <strong className="text-[#0B1945] font-bold">Ouattish Training Revolution</strong>, demonstrating after clinical testing an estimated scale entry of
                      </p>

                      <div className="inline-block px-5 py-2.5 bg-[#0B1945] text-white border-2 border-[#F4A300] rounded-xl font-mono text-xl font-black mt-2">
                        LEVEL : {currentLevel} (CEFR Esc.)
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-8 border-t border-[#F4A300]/20 relative z-10" id="diploma-signatures">
                      <div className="text-left font-sans text-[10px]">
                        <span className="font-bold text-gray-950 block">M. Alain Ouattara</span>
                        <span className="text-gray-400 block mt-0.5">Directeur Général, Ouattish</span>
                      </div>

                      {/* Seal badge stamp */}
                      <div className="w-16 h-16 rounded-full bg-[#F4A300]/10 border-2 border-[#F4A300] flex items-center justify-center p-1 relative rotate-6">
                        <div className="w-full h-full rounded-full border border-dashed border-[#F4A300] flex items-center justify-center text-[7px] text-[#F4A300] font-sans font-black uppercase leading-tight text-center">
                          Official Seal
                        </div>
                      </div>

                      <div className="text-right font-sans text-[10px]">
                        <span className="font-bold text-gray-950 block">Coach Easy</span>
                        <span className="text-gray-400 block mt-0.5">Head of Language Pedagogy</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      alert("Impression lancée ! Votre certificat s'enregistre au format PDF pour votre dossier.");
                      window.print();
                    }}
                    className="mt-6 px-6 py-3 bg-[#0B1945] hover:bg-[#F4A300] hover:text-[#0B1945] text-white font-extrabold text-sm rounded-xl transition duration-200 shadow-md cursor-pointer flex items-center gap-1.5"
                  >
                    Imprimer / Enregistrer mon Certificat (PDF)
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
