import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BannerPreuve from './components/BannerPreuve';
import TestimonialSlider from './components/TestimonialSlider';
import PaymentSimulator from './components/PaymentSimulator';
import LMSPortal from './components/LMSPortal';
import AdminPortal from './components/AdminPortal';
import Logo from './components/Logo';
import { PROGRAMS, PARTNERS, FAQS, BLOG_POSTS } from './data';
import {
  BookOpen, Compass, Award, ShieldAlert, Sparkles, Phone, MessageSquare, Mail, MapPin,
  ChevronRight, ArrowRight, CheckCircle2, ChevronDown, Calendar, Send, ExternalLink, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  
  // Poster lightbox modal state
  const [showPosterModal, setShowPosterModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowPosterModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  // Quick dynamic reading of blog content
  const [readingBlogPostId, setReadingBlogPostId] = useState<string | null>(null);

  // Default values for restoration
  const DEFAULT_COACHES = [
    {
      name: 'M. Alain Ouattara',
      role: 'Directeur Général & Fondateur (THE CEO)',
      desc: 'Expert en stratégie éducative et insertion professionnelle internationale.',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80'
    },
    {
      name: 'Coach Ouatt',
      role: 'Responsable Pédagogique & Conversation',
      desc: 'Formateur certifié d\'anglais des affaires avec 10 ans d\'expérience.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80'
    },
    {
      name: 'Coach Easy',
      role: 'Directeur d\'Onboarding & Grammaire',
      desc: 'Spécialiste de la simplification des règles linguistiques pour grands débutants.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80'
    },
    {
      name: 'Coach Ezan',
      role: 'Mentor Prononciation & Phonétique',
      desc: 'Passionnée par l\'accompagnement continu et l\'élimination de la peur d\'expression.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80'
    },
    {
      name: 'Coach Umaar',
      role: 'Spécialiste Certifications (TOEIC, TOEFL)',
      desc: 'Ancien examinateur et jury d\'examens linguistiques internationaux d\'élite.',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80'
    }
  ];

  const DEFAULT_SITE_SETTINGS = {
    cohortAlertText: 'Alerte Cohorte : Rentrée ce lundi 15 Juin !',
    heroTitle: 'Parlez anglais avec confiance en 6 mois, c\'est garanti.',
    heroSubtitle: 'Ouattish est le centre de formation linguistique d\'Afrique de l\'Ouest combinant immersion orale ludique quotidienne sur Telegram et préparation d\'élite aux certifications internationales.',
    whatsappWelcome: 'Hello! Je suis Alain d\'Ouattish. Comment puis-je vous aider dans votre apprentissage de l\'anglais aujourd\'hui ?',
    contactPhone: '+225 07 68 00 12 34',
    address: 'Bingerville sur le Boulevard François Mitterrand, tout près de la Pharmacie Saint Sylvestre',
    statStudents: '3+ Ans d\'activité',
    statCountries: '8+ Pays s\'exercent',
    statSatisfaction: '98.5% Réussite',
    statCoaches: '75+ Mentors'
  };

  // State management loads from and saves to local storage
  const [coaches, setCoaches] = useState(() => {
    const stored = localStorage.getItem('ouattish_coaches');
    return stored ? JSON.parse(stored) : DEFAULT_COACHES;
  });

  const [siteSettings, setSiteSettings] = useState(() => {
    const stored = localStorage.getItem('ouattish_site_settings');
    return stored ? JSON.parse(stored) : DEFAULT_SITE_SETTINGS;
  });

  const handleUpdateCoaches = (newCoaches: any) => {
    setCoaches(newCoaches);
    localStorage.setItem('ouattish_coaches', JSON.stringify(newCoaches));
  };

  const handleUpdateSiteSettings = (newSettings: any) => {
    setSiteSettings(newSettings);
    localStorage.setItem('ouattish_site_settings', JSON.stringify(newSettings));
  };

  const handleResetCoaches = () => {
    setCoaches(DEFAULT_COACHES);
    localStorage.setItem('ouattish_coaches', JSON.stringify(DEFAULT_COACHES));
  };

  const handleResetSiteSettings = () => {
    setSiteSettings(DEFAULT_SITE_SETTINGS);
    localStorage.setItem('ouattish_site_settings', JSON.stringify(DEFAULT_SITE_SETTINGS));
  };

  // Keep original 'team' identifier pointing to our coaches state for complete backward compatibility
  const team = coaches;

  // Quick WhatsApp float panel state
  const [showWhatsAppChat, setShowWhatsAppChat] = useState(false);
  const [waMessage, setWaMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'agent'; text: string }[]>([]);

  useEffect(() => {
    setChatHistory([
      { sender: 'agent', text: siteSettings.whatsappWelcome }
    ]);
  }, [siteSettings.whatsappWelcome]);

  const handleSendWaMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waMessage.trim()) return;

    const userText = waMessage;
    setChatHistory(prev => [...prev, { sender: 'user', text: userText }]);
    setWaMessage('');

    // Simulated responsive agent reply based on African English context
    setTimeout(() => {
      let reply = 'Merci pour votre intérêt ! Je vous propose de faire notre Test de Niveau en cliquant sur le bouton principal en haut de notre site, ou de m\'indiquer si vous préférez être rappelé par téléphone.';
      if (userText.toLowerCase().includes('prix') || userText.toLowerCase().includes('tarif') || userText.toLowerCase().includes('payer')) {
        reply = 'Nos tarifs sont extrêmement accessibles (de 15 000 à 85 000 FCFA/mois) payables commodément par Wave, Orange Money, MTN ou Moov Money ! Souhaitez-vous que l\'on valide votre formule idéale ?';
      } else if (userText.toLowerCase().includes('toeic') || userText.toLowerCase().includes('toefl') || userText.toLowerCase().includes('ielts')) {
        reply = 'Nous avons un module de préparation d\'élite pour le TOEIC, TOEFL et IELTS avec simulateur d\'examen blanc et correction personnalisée par nos coachs certifiés !';
      }
      setChatHistory(prev => [...prev, { sender: 'agent', text: reply }]);
    }, 1500);
  };

  const handleRegisterWithProgram = (programId: string) => {
    setActiveSection('register');
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const activeBlog = BLOG_POSTS.find(post => post.id === readingBlogPostId);

  return (
    <div className="bg-[#FAF9F6] text-gray-800 min-h-screen flex flex-col font-sans selection:bg-[#F4A300]/30 selection:text-gray-900" id="ouattish-application-root">
      
      {/* Top Header Navbar */}
      <Navbar activeSection={activeSection} onSectionChange={setActiveSection} />

      {/* Main Container Content */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          
          {/* Section 1: HOME PAGE */}
          {activeSection === 'home' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="home-section"
            >
              {/* Hero Section with high-fidelity official poster as background */}
              <section 
                className="relative bg-[#0B1945] text-white py-16 sm:py-24 overflow-hidden bg-cover bg-center bg-no-repeat transition-all duration-300" 
                id="hero-section"
                style={{ 
                  backgroundImage: `linear-gradient(to right, rgba(11, 25, 69, 0.96) 25%, rgba(11, 25, 69, 0.85) 60%, rgba(11, 25, 69, 0.94) 100%), url('https://res.cloudinary.com/dbkcbrvjq/image/upload/v1781497746/ChatGPT_Image_15_juin_2026_03_44_34_ixkkh6.png')` 
                }}
              >
                {/* Decorative background shapes mimicking company booklet geometry */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#BE185D]/15 rounded-full -translate-y-16 translate-x-16 blur-2xl pointer-events-none" />
                <div className="absolute -bottom-10 left-10 w-80 h-80 bg-[#F4A300]/8 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    {/* Left text column */}
                    <div className="lg:col-span-7 space-y-6 text-center lg:text-left" id="hero-left-text">
                      <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-900/60 border border-blue-500/20 rounded-full text-xs font-semibold text-[#F4A300] uppercase tracking-wider">
                          <Sparkles className="w-4 h-4 animate-pulse" />
                          {siteSettings.cohortAlertText}
                        </span>
                        
                        <button
                          onClick={() => setShowPosterModal(true)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-xs font-semibold text-white transition duration-200 cursor-pointer text-center backdrop-blur-xs select-none"
                        >
                          👁 Voir l'affiche de rentrée
                        </button>
                      </div>

                      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white font-sans">
                        {siteSettings.heroTitle}
                      </h1>

                      <p className="text-base sm:text-lg text-blue-100/90 leading-relaxed max-w-2xl">
                        {siteSettings.heroSubtitle}
                      </p>

                      <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                        <button
                          onClick={() => setActiveSection('register')}
                          className="px-8 py-4 bg-[#F4A300] hover:bg-yellow-400 text-[#0B1945] font-black uppercase text-xs tracking-wider rounded-xl transition duration-300 shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          Faire mon Test de niveau libre
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </button>
                        
                        <button
                          onClick={() => setActiveSection('programs')}
                          className="px-8 py-4 border-2 border-white/20 hover:border-white/40 hover:bg-white/5 text-white font-bold uppercase text-xs tracking-wider rounded-xl transition cursor-pointer"
                        >
                          Découvrir nos cours
                        </button>
                      </div>

                      {/* Micro points of reassurance */}
                      <div className="pt-4 flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start text-xs text-blue-200">
                        <span className="flex items-center gap-1.5 font-medium">✓ Agrément d'État</span>
                        <span className="flex items-center gap-1.5 font-medium">✓ Zéro stress à l'oral</span>
                        <span className="flex items-center gap-1.5 font-medium">✓ Payable par Mobile Money</span>
                      </div>
                    </div>

                    {/* Right media visual column */}
                    <div className="lg:col-span-5 relative" id="hero-right-visual">
                      <div className="relative w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl bg-indigo-950">
                        {/* Realistic high-fidelity African students photo representation */}
                        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500')` }} />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                        
                        {/* Dynamic Floating Badge */}
                        <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-white">
                          <div className="text-xs font-bold text-[#F4A300] uppercase tracking-wider">NOS CHIFFRES CLES</div>
                          <p className="text-sm font-black mt-1 leading-tight">Structure d'excellence élue meilleur programme innovant</p>
                          <span className="text-[10px] text-gray-300 block mt-1">Bingerville, Côte d'Ivoire</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* Statistical Trust Proof Banner */}
              <BannerPreuve customStats={{
                students: siteSettings.statStudents,
                countries: siteSettings.statCountries,
                satisfaction: siteSettings.statSatisfaction,
                coaches: siteSettings.statCoaches
              }} />

              {/* Differentiators Section ("Pourquoi Ouattish") */}
              <section className="py-20 bg-white" id="why-us-section">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
                      Notre Différence Stratégique
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1945] mt-4 tracking-tight font-sans">
                      Pourquoi choisir Ouattish plutôt que les cours scolaires ?
                    </h2>
                    <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                      Nous combinons les forces institutionnelles locales avec la souplesse digitale pour vous garantir des résultats en 6 mois.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="diff-cards-grid">
                    {/* Differentiator 1 */}
                    <div className="p-6 sm:p-8 bg-gray-50 rounded-2xl border border-gray-150 space-y-4">
                      <div className="w-12 h-12 bg-amber-50 text-[#F4A300] rounded-xl flex items-center justify-center text-lg shrink-0">
                        💳
                      </div>
                      <h4 className="text-lg font-bold text-gray-950">ACCESSIBILITÉ FINANCIÈRE</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        Des tarifs adaptés au pouvoir d'achat d'Afrique subsaharienne. Payez sereinement par tranche mensuelle via <strong>Wave, Orange, MTN ou Moov Money</strong>. Finies les barrières bancaires !
                      </p>
                    </div>

                    {/* Differentiator 2 */}
                    <div className="p-6 sm:p-8 bg-gray-50 rounded-2xl border border-gray-150 space-y-4">
                      <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-lg shrink-0">
                        🔄
                      </div>
                      <h4 className="text-lg font-bold text-gray-950">DOUBLE APPROCHE D'ÉLITE</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        L'unique méthode alliant une immersion orale spontanée 24h/24 via salons de discussion Telegram et une préparation intensive rigoureuse aux certifications internationales (TOEIC, TOEFL, IELTS).
                      </p>
                    </div>

                    {/* Differentiator 3 */}
                    <div className="p-6 sm:p-8 bg-gray-50 rounded-2xl border border-gray-150 space-y-4">
                      <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-lg shrink-0">
                        🌍
                      </div>
                      <h4 className="text-lg font-bold text-gray-950">ANCRAGE LOCAL ENGAGÉ</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        Tous nos contenus, études de cas et exercices sont contextualisés pour l'Afrique de l'Ouest, animés par des coachs résidents et internationaux comprenant parfaitement vos défis professionnels.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Programs Quick Preview */}
              <section className="py-20 bg-gray-50/55 border-t border-gray-100" id="programs-preview-section">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col sm:flex-row justify-between items-baseline gap-4 mb-12">
                    <div>
                      <span className="text-xs font-bold text-[#F4A300] uppercase tracking-wider block">CONÇUS POUR VOTRE RÉUSSITE</span>
                      <h2 className="text-3xl font-black text-[#0B1945] tracking-tight mt-1 font-sans">Aperçu de nos parcours de formation</h2>
                    </div>

                    <button
                      onClick={() => setActiveSection('programs')}
                      className="text-[#1A73E8] hover:text-blue-700 font-extrabold text-xs uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                    >
                      Détailler tous nos programmes
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="programs-home-grid">
                    {PROGRAMS.map(prog => (
                      <div key={prog.id} className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-150 shadow-xs flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <span className="inline-block px-2.5 py-0.5 bg-blue-50 text-[#1A73E8] font-bold text-[10px] uppercase rounded-md tracking-wider">
                              {prog.badge}
                            </span>
                            <span className="text-[10px] text-gray-400 font-bold uppercase">{prog.duration}</span>
                          </div>

                          <h3 className="text-lg font-extrabold text-gray-950 mb-2 leading-tight">{prog.title}</h3>
                          <p className="text-gray-500 text-xs leading-relaxed mb-4">{prog.shortDesc}</p>
                        </div>

                        <div className="pt-4 border-t border-gray-150 flex items-center justify-between">
                          <span className="text-xs text-gray-900 font-semibold">{prog.format}</span>
                          <button
                            onClick={() => handleRegisterWithProgram(prog.id)}
                            className="text-[#1A73E8] hover:text-blue-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
                          >
                            Sélectionner
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Our Team Section */}
              <section className="py-20 bg-white" id="team-section">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-xs font-bold text-pink-600 uppercase tracking-widest bg-pink-50 px-3 py-1 rounded-full">
                      Qui Sommes-Nous ?
                    </span>
                    <h2 className="text-3xl font-extrabold text-[#0B1945] mt-4 tracking-tight">Notre équipe de choc à Bingerville</h2>
                    <p className="text-sm text-gray-500 leading-relaxed mt-2">
                      Nos formateurs expérimentés sont passionnés par l'enseignement et le soutien de premier ordre qu'ils apportent à nos apprenants.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-6" id="team-cards-grid">
                    {team.map((member, idx) => (
                      <div key={idx} className="text-center space-y-3 bg-gray-50 p-4 rounded-2xl border border-gray-150">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-white shadow shadow-gray-200"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="font-bold text-xs text-slate-900 font-sans leading-snug">{member.name}</h4>
                          <span className="text-[9px] font-bold text-blue-600 uppercase block tracking-wider mt-0.5">{member.role}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 leading-normal">{member.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Real User Reviews Section */}
              <section className="py-20 bg-[#0B1945]/5 relative overflow-hidden" id="testimonials-section">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-xs font-bold text-[#1A73E8] uppercase tracking-wider">PREUVE SOCIALE</span>
                    <h2 className="text-3xl font-black text-gray-900 mt-2 tracking-tight">Recommandations & Retours de nos élèves</h2>
                  </div>

                  <TestimonialSlider />
                </div>
              </section>

              {/* Partners section */}
              <section className="py-12 bg-white" id="partners-section">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#F4A300]">Fiers de collaborer avec :</span>
                  <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12" id="partners-logos-col">
                    {PARTNERS.map(partner => (
                      <div key={partner.id} className="flex items-center gap-1.5 text-gray-400 font-bold hover:text-gray-800 transition">
                        <span className="text-xl">{partner.logo}</span>
                        <span className="text-xs uppercase tracking-wider font-sans font-extrabold">{partner.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Bottom CTA section */}
              <section className="bg-[#0B1945] text-white py-14 relative" id="bottom-call-to-action">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
                  <h3 className="text-3xl font-black tracking-tight leading-tight">Voulez-vous atteindre votre plein potentiel aujourd'hui ?</h3>
                  <p className="text-blue-100 text-xs max-w-lg mx-auto">
                    Rejoignez-nous chez Ouattish et laissez-nous vous aider à maîtriser enfin cette langue pour saisir de nouvelles opportunités de carrière.
                  </p>
                  <button
                    onClick={() => setActiveSection('register')}
                    className="mt-2 inline-flex items-center gap-2 py-4 px-8 bg-[#F4A300] hover:bg-yellow-400 text-[#0B1945] font-black uppercase text-xs tracking-wider rounded-xl transition duration-300 cursor-pointer shadow-lg"
                  >
                    Démarrer mon test de niveau rapide
                    <ArrowRight className="w-4.5 h-4.5" />
                  </button>
                </div>
              </section>
            </motion.div>
          )}

          {/* Section 2: PROGRAMS LISTING PAGE */}
          {activeSection === 'programs' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              key="programs-section"
              className="py-16 sm:py-20"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mx-auto text-center mb-16">
                  <span className="text-xs font-extrabold text-[#1A73E8] uppercase bg-blue-50 px-3 py-1 rounded-full">NOTRE OFFRE PÉDAGOGIQUE COMPLÈTE</span>
                  <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mt-3 font-sans tracking-tight">Apprenez à parler anglais sans blocage ni théorie inutile</h2>
                  <p className="text-xs text-gray-500 mt-2">Tous nos programmes intègrent l'immersion intensive et l'accompagnement régulier par nos coachs de choc.</p>
                </div>

                <div className="space-y-12" id="full-programs-listing">
                  {PROGRAMS.map((prog, idx) => (
                    <div
                      key={prog.id}
                      className={`bg-white rounded-3xl border border-gray-150 p-6 sm:p-10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden`}
                    >
                      <div className="lg:col-span-7 space-y-4">
                        <div className="flex flex-wrap gap-2 items-center">
                          <span className="px-3 py-1 bg-blue-50 text-[#1A73E8] font-bold text-[10px] uppercase rounded-full tracking-wider">
                            {prog.badge}
                          </span>
                          <span className="px-3 py-1 bg-gray-150 text-gray-500 font-semibold text-[10px] rounded-full">
                            Durée : {prog.duration}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-black text-gray-950 font-sans tracking-tight">{prog.title}</h3>
                        <p className="text-gray-500 text-xs leading-relaxed">{prog.longDesc}</p>

                        <div className="space-y-2 pt-2" id="prog-features-bullets">
                          <span className="block text-[10.5px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 font-sans">Compétences et inclusions incluses :</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600 font-medium">
                            {prog.features.map((feat, fidx) => (
                              <div key={fidx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-5 bg-gray-50 border border-gray-100 p-6 rounded-2xl flex flex-col justify-between h-full min-h-[220px]" id="prog-sidebar-price">
                        <div className="space-y-4">
                          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">INFOS PRATIQUES</div>
                          
                          <div className="space-y-2.5 text-xs">
                            <div className="flex justify-between">
                              <span className="text-gray-400">Format :</span>
                              <span className="font-bold text-gray-900">{prog.format}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">Niveau d'entrée :</span>
                              <span className="font-bold text-[#1A73E8]">{prog.requiredLevel}</span>
                            </div>
                            <div className="flex justify-between pr-4">
                              <span className="text-gray-400">Paiement autorisé :</span>
                              <span className="font-bold text-emerald-600">Mobile Money / Cartes</span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-6 border-t border-gray-200 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase block tracking-wider">A partir de</span>
                            <span className="text-xl font-bold font-mono text-gray-905">{prog.priceBase.toLocaleString()} FCFA</span>
                            <span className="text-[9.5px] text-gray-400 block font-semibold mt-0.5">/ par mois</span>
                          </div>

                          <button
                            onClick={() => handleRegisterWithProgram(prog.id)}
                            className="bg-[#0B1945] hover:bg-[#F4A300] hover:text-[#0B1945] text-white font-extrabold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-md transition duration-300 text-center cursor-pointer"
                          >
                            Sélectionner ce cours
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Section 3: PRICING PLANS */}
          {activeSection === 'pricing' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              key="pricing-section"
              className="py-16 sm:py-20"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mx-auto text-center mb-16">
                  <span className="text-xs font-extrabold text-[#F4A300] bg-slate-900 px-3 py-1 rounded-full uppercase tracking-wider">TARIFS TRANSPARENTS SANS SURPRISE</span>
                  <h2 className="text-3xl sm:text-4xl font-black text-[#0B1945] mt-4 font-sans tracking-tight">Une formule adaptée à votre rythme et budget</h2>
                  <p className="text-xs text-gray-500 mt-2">Dépassez vos complexes professionnels sans vous ruiner grâce à des facilités de caisses régionales innovantes.</p>
                </div>

                <div className="bg-white rounded-3xl border border-gray-150 p-6 sm:p-10 shadow-lg space-y-6 max-w-4xl mx-auto" id="pricing-matrix">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {/* Starter Price Column */}
                    <div className="border border-gray-150 p-5 rounded-2xl flex flex-col justify-between" id="pricing-starter">
                      <div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Starter</span>
                        <h4 className="text-xl font-bold font-mono text-gray-900 mt-1">15k - 25k <span className="text-xs">FCFA</span></h4>
                        <p className="text-[9.5px] text-gray-400 mb-4 font-medium">Idéal pour démarrer en douceur</p>
                        <ul className="text-[11px] text-gray-500 space-y-2 border-t border-gray-100 pt-3">
                          <li>✓ 1000+ cours vidéos</li>
                          <li>✓ Groupe de pratique Telegram</li>
                          <li>✓ 1 session live de groupe / sem</li>
                          <li>✓ Fiches mémo mobiles</li>
                        </ul>
                      </div>
                      <button
                        onClick={() => setActiveSection('register')}
                        className="w-full mt-6 py-2.5 bg-gray-100 hover:bg-gray-250 text-gray-800 font-bold text-xs rounded-xl text-center"
                      >
                        S'inscrire
                      </button>
                    </div>

                    {/* Pro Price Column */}
                    <div className="border-2 border-[#F4A300] bg-amber-50/10 p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden" id="pricing-pro">
                      <span className="absolute -top-1 -right-4 bg-[#F4A300] text-slate-950 font-black text-[7px] px-4 py-1 rotate-45 uppercase">Best</span>
                      <div>
                        <span className="text-[10px] font-black text-[#F4A300] uppercase tracking-wider">Pro (Immersion)</span>
                        <h4 className="text-xl font-bold font-mono text-gray-900 mt-1">35k - 55k <span className="text-xs">FCFA</span></h4>
                        <p className="text-[9.5px] text-gray-400 mb-4 font-medium">Recommandé pour un déblocage oral</p>
                        <ul className="text-[11px] text-gray-500 space-y-2 border-t border-gray-100 pt-3 font-semibold">
                          <li className="text-gray-900">✓ Inclusions Starter</li>
                          <li>✓ Coach référent dédié un-à-un</li>
                          <li>✓ 2 sessions live Zoom / sem</li>
                          <li className="text-blue-600">✓ Feedbacks & corrections audio</li>
                        </ul>
                      </div>
                      <button
                        onClick={() => setActiveSection('register')}
                        className="w-full mt-6 py-2.5 bg-[#0B1945] hover:bg-[#F4A300] hover:text-[#0B1945] text-white font-bold text-xs rounded-xl text-center"
                      >
                        Sélectionner
                      </button>
                    </div>

                    {/* Premium Price Column */}
                    <div className="border border-gray-150 p-5 rounded-2xl flex flex-col justify-between" id="pricing-premium">
                      <div>
                        <span className="text-[10px] font-black text-purple-600 uppercase tracking-wider">Premium</span>
                        <h4 className="text-xl font-bold font-mono text-gray-900 mt-1">75k - 100k <span className="text-xs">FCFA</span></h4>
                        <p className="text-[9.5px] text-gray-400 mb-4 font-medium">Pour les examens et le leadership</p>
                        <ul className="text-[11px] text-gray-500 space-y-2 border-t border-gray-100 pt-3">
                          <li className="font-semibold text-gray-800">✓ Inclusions Pro</li>
                          <li>✓ Tutorats individuels privés</li>
                          <li>✓ Préparation TOEFL/TOEIC/IELTS</li>
                          <li>✓ Coaching carrière & CV</li>
                        </ul>
                      </div>
                      <button
                        onClick={() => setActiveSection('register')}
                        className="w-full mt-6 py-2.5 bg-gray-100 hover:bg-gray-250 text-gray-800 font-bold text-xs rounded-xl text-center"
                      >
                        S'inscrire
                      </button>
                    </div>

                    {/* Enterprise Column */}
                    <div className="border border-gray-150 p-5 rounded-2xl bg-gray-50 flex flex-col justify-between" id="pricing-enterprise">
                      <div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Entreprise / PME</span>
                        <h4 className="text-base font-bold text-gray-900 mt-2 font-sans">Sur devis</h4>
                        <p className="text-[9.5px] text-gray-400 mb-4 font-medium">Facturation institutionnelle DRH</p>
                        <ul className="text-[11px] text-gray-500 space-y-2 border-t border-gray-100 pt-3">
                          <li>✓ Classes de groupe privatisées</li>
                          <li>✓ Rapports de progression RH</li>
                          <li>✓ Anglais sectoriel spécifique</li>
                          <li>✓ Paiements par virement</li>
                        </ul>
                      </div>
                      <a
                        href="mailto:contact@ouattish.com"
                        className="w-full mt-6 py-2.5 bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs rounded-xl text-center block"
                      >
                        Demander un devis
                      </a>
                    </div>
                  </div>

                  {/* Payment integrations detail as specified in Section 5.3 */}
                  <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
                    <span className="font-extrabold text-slate-500">Moyens de paiement validés en Afrique de l'Ouest :</span>
                    <div className="flex flex-wrap gap-3" id="mobile-payment-branding">
                      <span className="px-3.5 py-1 bg-[#EEF2F6] border border-gray-200 font-bold rounded-lg uppercase tracking-wider text-[9px] text-blue-700">Wave 🌊</span>
                      <span className="px-3.5 py-1 bg-[#FFF7ED] border border-orange-100 font-bold rounded-lg uppercase tracking-wider text-[9px] text-[#EA580C]">Orange Money 🍊</span>
                      <span className="px-3.5 py-1 bg-[#FEFCE8] border border-yellow-100 font-bold rounded-lg uppercase tracking-wider text-[9px] text-yellow-700">MTN MoMo 🔑</span>
                      <span className="px-3.5 py-1 bg-[#ECFDF5] border border-emerald-100 font-bold rounded-lg uppercase tracking-wider text-[9px] text-emerald-700">Moov Money 🟢</span>
                      <span className="px-3.5 py-1 bg-gray-50 border border-gray-200 font-bold rounded-lg uppercase tracking-wider text-[9px] text-gray-500">CB & PayPal 💳</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Section 4: LMS PORTAL */}
          {activeSection === 'lms' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="lms-section"
              className="py-14"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-lg mx-auto mb-10">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">DÉMO ETUDIANT OUATTISH</span>
                  <h2 className="text-2.5xl font-black text-[#0B1945] tracking-tight mt-3">Espace Apprenant (LMS)</h2>
                </div>

                <LMSPortal />
              </div>
            </motion.div>
          )}

          {/* Section 5: BLOG, FAQ & RESOURCES */}
          {activeSection === 'blog' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              key="blog-section"
              className="py-16 sm:py-20 animate-fade-in"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="blog-page-panel">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  
                  {/* Left Column: Educational Articles (Blog) */}
                  <div className="lg:col-span-7 space-y-8" id="blog-left-col">
                    <div>
                      <span className="text-xs font-bold text-blue-600 uppercase block tracking-wider">STRATÉGIE ET RESSOURCES GRATUITES</span>
                      <h2 className="text-3xl font-black text-gray-950 font-sans tracking-tight block mt-1">Le Blog d'Ouattish</h2>
                      <p className="text-xs text-gray-500 mt-1">Découvrez nos analyses, astuces de révision TOEIC, et secrets d'expression orale.</p>
                    </div>

                    <div className="space-y-6" id="blog-feeds-listing">
                      {BLOG_POSTS.map(post => (
                        <article key={post.id} className="bg-white rounded-2xl border border-gray-150 p-5 shadow-xs hover:shadow transition-shadow duration-200">
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-full h-44 object-cover rounded-xl mb-4"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold mb-2">
                            <span className="text-[#1A73E8] uppercase tracking-wider">{post.category}</span>
                            <span>{post.readTime} de lecture • {post.date}</span>
                          </div>
                          
                          <h4 className="font-extrabold text-gray-905 text-base leading-snug">{post.title}</h4>
                          <p className="text-xs text-gray-500 leading-relaxed mt-2 line-clamp-2">{post.summary}</p>
                          
                          <button
                            onClick={() => setReadingBlogPostId(readingBlogPostId === post.id ? null : post.id)}
                            className="mt-4 text-[11px] font-black text-[#1A73E8] hover:text-[#0B1945] underline uppercase tracking-wider cursor-pointer"
                          >
                            {readingBlogPostId === post.id ? 'Fermer l\'article' : 'Lire l\'article complet'}
                          </button>

                          {/* Dynamic detailed blog drawer */}
                          {readingBlogPostId === post.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="mt-4 p-4 border-t border-gray-100 text-xs text-gray-600 leading-relaxed space-y-4 whitespace-pre-line bg-gray-50 rounded-xl"
                            >
                              {post.content}
                            </motion.div>
                          )}
                        </article>
                      ))}
                    </div>

                    {/* Downloadable mock coupon resources as requested in Section 5.6 */}
                    <div className="p-6 bg-[#0B1945]/5 rounded-2xl border border-gray-200 space-y-3" id="lead-magnet-box">
                      <span className="text-[10px] bg-slate-900 text-[#F4A300] font-black px-2 py-0.5 rounded uppercase block tracking-wider w-fit">Gratuit • Lead Magnet</span>
                      <h4 className="font-extrabold text-slate-950 text-sm">Téléchargez notre Guide de Conjugaison & Vocabulaire d'Affaires</h4>
                      <p className="text-[11.5px] text-gray-500 leading-relaxed">
                        Plus de 50 pages rédigées exclusivement par Coach Ouatt et l'équipe pédagogique d'Ouattish pour vous doter des formulations orales les plus recherchées par les multinationales d'Afrique de l'Ouest.
                      </p>
                      <button
                        onClick={() => alert('Félicitations ! Votre téléchargement PDF est lancé.')}
                        className="py-2.5 px-4 bg-[#0B1945] hover:bg-[#F4A300] hover:text-[#0B1945] text-white font-extrabold text-xs rounded-xl shadow transition"
                      >
                        Télécharger le Kit de survie Anglais (PDF)
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Active FAQs (Section 5.3) */}
                  <div className="lg:col-span-5 space-y-6" id="blog-right-faq">
                    <div>
                      <span className="text-xs font-bold text-[#F4A300] uppercase block tracking-wider">SUPPORT & CLARTÉ RAPIDE</span>
                      <h3 className="text-2xl font-black text-gray-950 font-sans tracking-tight block mt-1">FAQ & Support</h3>
                      <p className="text-xs text-gray-400 mt-1">Vous avez des questions ? Nous avons les réponses à vos objections les plus fréquentes.</p>
                    </div>

                    <div className="space-y-3.5" id="faqs-accordion-wrapper">
                      {FAQS.map((faq, idx) => (
                        <div key={idx} className="bg-white border border-gray-150 rounded-xl overflow-hidden shadow-2xs">
                          <button
                            onClick={() => toggleFaq(idx)}
                            className="w-full p-4 text-left font-extrabold text-xs text-[#0B1945] hover:bg-gray-50/50 flex justify-between items-center transition cursor-pointer"
                          >
                            <span className="pr-4">{faq.q}</span>
                            <ChevronDown className={`w-4 h-4 text-[#F4A300] transition-transform duration-200 shrink-0 ${openFaqIdx === idx ? 'rotate-180' : ''}`} />
                          </button>
                          
                          {openFaqIdx === idx && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="px-4 pb-4 text-xs text-gray-500 leading-relaxed border-t border-gray-50 pt-3"
                            >
                              {faq.a}
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          )}

          {/* Section 6: REGISTRATION WIZARD */}
          {activeSection === 'register' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              key="register-section"
              className="py-14 sm:py-20"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <PaymentSimulator
                  initialProgramId={PROGRAMS[0].id}
                  onSuccess={(profile) => {
                    console.log('User profile registered:', profile);
                  }}
                />
              </div>
            </motion.div>
          )}

          {/* Section 7: ADMIN PORTAL */}
          {activeSection === 'admin' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              key="admin-section"
            >
              <AdminPortal
                coaches={coaches}
                onUpdateCoaches={handleUpdateCoaches}
                siteSettings={siteSettings}
                onUpdateSiteSettings={handleUpdateSiteSettings}
                onResetCoaches={handleResetCoaches}
                onResetSiteSettings={handleResetSiteSettings}
                onGoHome={() => setActiveSection('home')}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Floating Active WhatsApp Dial Helper Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3" id="whatsapp-floating-assistant">
        {showWhatsAppChat && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-80 h-[380px] bg-white border border-gray-100 rounded-2.5xl shadow-2xl overflow-hidden flex flex-col justify-between"
            id="wa-chat-window"
          >
            {/* WA window header */}
            <div className="bg-[#0b5e3a] p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#1A73E8]/10 border border-emerald-400 flex items-center justify-center font-black text-sm text-[#F4A300]">
                  O
                </div>
                <div>
                  <span className="font-extrabold text-xs block">Conseiller d'Onboarding</span>
                  <span className="text-[10px] text-emerald-300 block leading-none">● En ligne à Bingerville</span>
                </div>
              </div>
              <button
                onClick={() => setShowWhatsAppChat(false)}
                className="text-gray-200 hover:text-white font-bold text-xs"
              >
                Fermer
              </button>
            </div>

            {/* WA Messages timeline */}
            <div className="flex-1 p-3.5 overflow-y-auto space-y-2 bg-[#f4ecea]" id="wa-timeline">
              {chatHistory.map((ch, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl text-xs max-w-[85%] leading-relaxed ${
                    ch.sender === 'agent'
                      ? 'bg-white mr-auto text-gray-800 border border-gray-100'
                      : 'bg-[#d9fdd3] ml-auto text-gray-900 border-b border-[#c3f2bc]'
                  }`}
                >
                  {ch.text}
                </div>
              ))}
            </div>

            {/* WA Input form */}
            <form onSubmit={handleSendWaMessage} className="p-3 border-t border-gray-100 bg-white flex gap-2">
              <input
                type="text"
                placeholder="Votre message d'anglais..."
                value={waMessage}
                onChange={e => setWaMessage(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-[#0b5e3a]"
              />
              <button
                type="submit"
                className="p-2 bg-[#0b5e3a] hover:bg-[#128c7e] text-white rounded-xl shrink-0"
                aria-label="Send WhatsApp message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}

        {/* The Action Circle Trigger */}
        <button
          onClick={() => setShowWhatsAppChat(!showWhatsAppChat)}
          className="w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/20 active:scale-95 transition-transform duration-200 cursor-pointer text-xl relative group"
          aria-label="Discussion WhatsApp"
          id="wa-trigger-btn"
        >
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500 text-[8px] font-black text-white items-center justify-center">1</span>
          </span>
          💬
        </button>
      </div>

      {/* Interactive Lightbox for Poster Image */}
      <AnimatePresence>
        {showPosterModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
            id="poster-lightbox-backdrop"
          >
            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative max-w-5xl w-full bg-[#0B1945]/95 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 flex flex-col items-center gap-4"
              id="poster-lightbox-content"
            >
              <div className="w-full flex items-center justify-between border-b border-slate-800/60 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F4A300] animate-pulse" />
                  <h4 className="text-xs font-extrabold text-white uppercase tracking-wider font-sans">
                    Affiche de la Rentrée Académique — Ouattish
                  </h4>
                </div>
                <button
                  onClick={() => setShowPosterModal(false)}
                  className="p-1 px-3 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold transition cursor-pointer"
                >
                  Fermer Esc ✕
                </button>
              </div>

              {/* Poster image body */}
              <div className="relative w-full aspect-video sm:aspect-[1983/793] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center">
                <img
                  src="https://res.cloudinary.com/dbkcbrvjq/image/upload/v1781497746/ChatGPT_Image_15_juin_2026_03_44_34_ixkkh6.png"
                  alt="Affiche de rentrée officielle Ouattish"
                  className="max-h-full max-w-full object-contain"
                  referrerPolicy="no-referrer"
                  id="poster-modal-image"
                />
              </div>

              {/* Modal footer detailing registration triggers */}
              <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <p className="text-[11px] text-gray-400 text-center sm:text-left leading-relaxed">
                  Notre prochaine cohorte débute ce <strong className="text-white">lundi 15 Juin</strong>. Inscrivez-vous dès maintenant ou testez votre niveau sans engagement.
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://res.cloudinary.com/dbkcbrvjq/image/upload/v1781497746/ChatGPT_Image_15_juin_2026_03_44_34_ixkkh6.png"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer transition whitespace-nowrap"
                  >
                    📥 Télécharger l'affiche
                  </a>
                  <button
                    onClick={() => {
                      setShowPosterModal(false);
                      setActiveSection('register');
                    }}
                    className="px-5 py-2 bg-[#F4A300] hover:bg-yellow-400 text-[#0B1945] font-black uppercase text-xs tracking-wider rounded-xl cursor-pointer transition shadow-lg shadow-amber-500/15 whitespace-nowrap"
                  >
                    Faire mon test de niveau →
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Landing Page Footer */}
      <footer className="bg-[#0B1945] text-white pt-16 pb-8 border-t border-slate-800" id="main-application-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Brand branding */}
          <div className="md:col-span-4 space-y-4" id="footer-branding-col">
            <Logo variant="light" showTagline={true} />
            <p className="text-xs text-blue-100/70 leading-relaxed max-w-sm pt-2">
              Centre agréé d'Afrique subsaharienne révolutionnant l'enseignement de l'anglais des affaires, de l'immersion orale et de la préparation TOEFL, TOEIC, IELTS.
            </p>
          </div>

          {/* Quick Sitemap Links */}
          <div className="md:col-span-4" id="footer-links-col">
            <h4 className="text-[#F4A300] font-black text-xs uppercase tracking-wider mb-4 font-sans">SITEMAP NAVIGATION</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-blue-100/80">
              <button onClick={() => setActiveSection('home')} className="hover:text-white transition hover:underline text-left cursor-pointer">Accueil</button>
              <button onClick={() => setActiveSection('programs')} className="hover:text-white transition hover:underline text-left cursor-pointer">Programmes</button>
              <button onClick={() => setActiveSection('pricing')} className="hover:text-white transition hover:underline text-left cursor-pointer">Tarifs</button>
              <button onClick={() => setActiveSection('lms')} className="hover:text-white transition hover:underline text-left cursor-pointer">Espace Éleve</button>
              <button onClick={() => setActiveSection('blog')} className="hover:text-white transition hover:underline text-left cursor-pointer">FAQ & Blog</button>
              <button onClick={() => setActiveSection('register')} className="hover:text-white transition hover:underline text-left cursor-pointer">Faire le Test</button>
            </div>
          </div>

          {/* Contacts and Location as specified on folder print booklet */}
          <div className="md:col-span-4 space-y-4" id="footer-contact-col">
            <h4 className="text-[#F4A300] font-black text-xs uppercase tracking-wider font-sans">BUREAU PHYSIQUE & CONTACT</h4>
            
            <div className="space-y-3 text-xs text-blue-100/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#F4A300] shrink-0 mt-0.5" />
                <span>{siteSettings.address}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-mono">{siteSettings.contactPhone}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>ouattish@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal copyrights line */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-400">
          <div>
            © 2026 Ouattish • Formation Anglais • Confidential • Tous droits réservés.
          </div>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:underline hover:text-white">Politique de Confidentialité (RGPD / ARTCI)</a>
            <span>•</span>
            <a href="#terms" className="hover:underline hover:text-white">Mentions Légales</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
