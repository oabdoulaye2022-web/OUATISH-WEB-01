import React, { useState, useEffect } from 'react';
import { 
  Lock, Settings, Users, Edit3, Trash2, Plus, RotateCcw, Check, 
  AlertCircle, Save, FileText, Layout, Phone, MapPin, Sparkles, Trophy,
  Search, DollarSign, RefreshCw, Calendar, CheckCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { db, collection, getDocs, deleteDoc, doc, query, orderBy } from '../firebase';
import { PROGRAMS } from '../data';

interface Coach {
  name: string;
  role: string;
  desc: string;
  avatar: string;
}

interface SiteSettings {
  cohortAlertText: string;
  heroTitle: string;
  heroSubtitle: string;
  whatsappWelcome: string;
  contactPhone: string;
  address: string;
  statStudents: string;
  statCountries: string;
  statSatisfaction: string;
  statCoaches: string;
}

interface AdminPortalProps {
  coaches: Coach[];
  onUpdateCoaches: (newCoaches: Coach[]) => void;
  siteSettings: SiteSettings;
  onUpdateSiteSettings: (newSettings: SiteSettings) => void;
  onResetCoaches: () => void;
  onResetSiteSettings: () => void;
  onGoHome: () => void;
}

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80', // Alain CEO
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80', // Coach Ouatt
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80', // Coach Easy
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80', // Coach Ezan
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80', // Coach Umaar
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80', // Woman business coach
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80', // Evy Avatar
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&auto=format&fit=crop&q=80', // Sharp business man
];

interface FirebaseRegistration {
  id: string;
  name: string;
  email: string;
  phone: string;
  currentLevel: string;
  estimatedLevel: string;
  objective: string;
  selectedProgramId: string;
  selectedFormula: string;
  paymentStatus: string;
  paymentMethod: string;
  createdAt: any;
  onboardingCallDate?: string;
  onboardingCallTime?: string;
}

export default function AdminPortal({
  coaches,
  onUpdateCoaches,
  siteSettings,
  onUpdateSiteSettings,
  onResetCoaches,
  onResetSiteSettings,
  onGoHome
}: AdminPortalProps) {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'coaches' | 'content' | 'registrations'>('coaches');

  // Firebase Registrations state
  const [registrations, setRegistrations] = useState<FirebaseRegistration[]>([]);
  const [isLoadingRegistrations, setIsLoadingRegistrations] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterFormula, setFilterFormula] = useState('all');

  const fetchRegistrations = async () => {
    setIsLoadingRegistrations(true);
    try {
      const q = query(collection(db, 'registrations'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data: FirebaseRegistration[] = [];
      querySnapshot.forEach((docSnap) => {
        data.push({
          id: docSnap.id,
          ...docSnap.data()
        } as FirebaseRegistration);
      });
      setRegistrations(data);
    } catch (error) {
      console.error("Error fetching registrations from Firestore:", error);
    } finally {
      setIsLoadingRegistrations(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchRegistrations();
    }
  }, [isAuthenticated]);

  const handleDeleteRegistration = async (id: string, name: string) => {
    if (confirm(`Voulez-vous vraiment supprimer l'inscription de ${name} ?`)) {
      try {
        await deleteDoc(doc(db, 'registrations', id));
        triggerNotification(`Inscription de ${name} supprimée avec succès.`);
        fetchRegistrations();
      } catch (error) {
        console.error("Error deleting registration:", error);
        alert("Impossible de supprimer cette inscription.");
      }
    }
  };

  const getFormulaPriceAmount = (formula: string): number => {
    switch (formula) {
      case 'starter': return 19000;
      case 'pro': return 45000;
      case 'premium': return 85000;
      default: return 0;
    }
  };

  const totalRevenue = registrations.reduce((acc, reg) => acc + getFormulaPriceAmount(reg.selectedFormula), 0);

  const filteredRegistrations = registrations.filter(reg => {
    const matchesSearch = 
      reg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.phone.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFormula = filterFormula === 'all' || reg.selectedFormula === filterFormula;
    
    return matchesSearch && matchesFormula;
  });

  const formatFirestoreDate = (timestamp: any): string => {
    if (!timestamp) return '-';
    if (timestamp.toDate) {
      return timestamp.toDate().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
    const d = new Date(timestamp);
    return d.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Coach editor state
  const [editingCoachIdx, setEditingCoachIdx] = useState<number | null>(null);
  const [isAddingCoach, setIsAddingCoach] = useState(false);
  const [coachForm, setCoachForm] = useState<Coach>({
    name: '',
    role: '',
    desc: '',
    avatar: AVATAR_PRESETS[0]
  });

  // Site text settings edit fields state
  const [settingsForm, setSettingsForm] = useState<SiteSettings>({ ...siteSettings });
  const [showSuccessNotification, setShowSuccessNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');

  // Handle default code security
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim().toLowerCase() === 'admin') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Mot de passe incorrect. Astuce: utilisez le mot de passe "admin"');
    }
  };

  const triggerNotification = (msg: string) => {
    setNotificationMsg(msg);
    setShowSuccessNotification(true);
    setTimeout(() => {
      setShowSuccessNotification(false);
    }, 4000);
  };

  // Site settings submit handler
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSiteSettings(settingsForm);
    triggerNotification('Les paramètres du site ont été mis à jour avec succès !');
  };

  // Reset settings handler
  const handleResetSettings = () => {
    if (confirm('Voulez-vous vraiment réinitialiser le texte du site aux valeurs d’origine ?')) {
      onResetSiteSettings();
      // Wait for reset state transfer
      setTimeout(() => {
        // Redraw local form state
        const stored = localStorage.getItem('ouattish_site_settings');
        if (stored) {
          setSettingsForm(JSON.parse(stored));
        }
      }, 50);
      triggerNotification('Texte du site réinitialisé aux valeurs d’origine.');
    }
  };

  // Coach update handlers
  const handleEditCoachClick = (idx: number) => {
    setEditingCoachIdx(idx);
    setIsAddingCoach(false);
    setCoachForm({ ...coaches[idx] });
  };

  const handleAddCoachClick = () => {
    setIsAddingCoach(true);
    setEditingCoachIdx(null);
    setCoachForm({
      name: '',
      role: '',
      desc: '',
      avatar: AVATAR_PRESETS[Math.min(coaches.length, AVATAR_PRESETS.length - 1)]
    });
  };

  const handleDeleteCoachClick = (idx: number) => {
    if (confirm(`Voulez-vous vraiment supprimer le profil de ${coaches[idx].name} ?`)) {
      const updated = coaches.filter((_, i) => i !== idx);
      onUpdateCoaches(updated);
      triggerNotification('Coach supprimé avec succès.');
    }
  };

  const handleCoachFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachForm.name || !coachForm.role || !coachForm.desc) {
      alert('Veuillez remplir tous les champs obligatoires du coach.');
      return;
    }

    if (isAddingCoach) {
      const updated = [...coaches, coachForm];
      onUpdateCoaches(updated);
      setIsAddingCoach(false);
      triggerNotification(`${coachForm.name} a été ajouté à la liste des coachs !`);
    } else if (editingCoachIdx !== null) {
      const updated = [...coaches];
      updated[editingCoachIdx] = coachForm;
      onUpdateCoaches(updated);
      setEditingCoachIdx(null);
      triggerNotification(`Les informations de ${coachForm.name} ont été mises à jour !`);
    }
  };

  const handleResetCoachesList = () => {
    if (confirm('Voulez-vous vraiment réinitialiser tous les profils de coachs par défaut ? Pourra écraser vos ajouts.')) {
      onResetCoaches();
      triggerNotification('La liste des coachs a été réinitialisée par défaut.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white border border-gray-150 rounded-2.5xl shadow-xl text-center" id="admin-auth-panel">
        <div className="w-16 h-16 rounded-full bg-blue-50 text-[#0B1945] flex items-center justify-center mx-auto mb-4" id="shield-icon-container">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 tracking-tight font-sans">Portail d'Administration</h2>
        <p className="text-xs text-gray-400 mt-2 font-medium max-w-xs mx-auto">
          Espace sécurisé pour modifier les formateurs résidents et configurer le contenu éditorial du site.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-4" id="admin-login-form">
          <div className="text-left space-y-1.5">
            <label className="text-[10.5px] font-bold uppercase tracking-wider text-gray-400 block" htmlFor="password-field">
              Mot de passe requis
            </label>
            <input
              type="password"
              id="password-field"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-[#1A73E8] focus:bg-white focus:outline-none rounded-xl text-xs font-bold font-mono tracking-widest placeholder-gray-300"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
            {authError && (
              <p className="text-[10px] text-pink-600 font-bold flex items-center gap-1 mt-1 leading-relaxed">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {authError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#0B1945] hover:bg-blue-900 text-white font-black uppercase text-xs tracking-wider rounded-xl cursor-pointer shadow transition duration-200"
          >
            Se Connecter • Valider
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col items-center gap-2">
          <span className="text-[10px] text-gray-400">Mot de passe de démonstration :</span>
          <span className="px-3 py-1 bg-gray-100 text-[#0B1945] font-black font-mono text-[11px] rounded-lg border border-gray-200">
            admin
          </span>
          <button 
            onClick={onGoHome}
            className="text-[11px] text-blue-600 hover:underline mt-2 font-semibold cursor-pointer"
          >
            Retourner à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto my-8 px-4 sm:px-6 lg:px-8" id="admin-dashboard-container">
      {/* Dynamic Success Toast */}
      {showSuccessNotification && (
        <div className="fixed top-24 right-6 z-50 p-4 bg-emerald-600 text-white rounded-2xl shadow-xl flex items-center gap-2.5 max-w-md animate-bounce" id="toast-success">
          <Check className="w-5 h-5 shrink-0 bg-white/15 p-0.5 rounded-full" />
          <span className="text-xs font-bold leading-normal">{notificationMsg}</span>
        </div>
      )}

      {/* Header element */}
      <div className="bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm mb-6" id="admin-banner">
        <div className="text-center sm:text-left">
          <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-3 py-1 rounded-full uppercase font-bold tracking-wider">
            Panneau d'administration en ligne • Live Editor
          </span>
          <h1 className="text-2.5xl font-black text-gray-900 tracking-tight font-sans mt-2">
            Tableau de Bord Ouattish
          </h1>
          <p className="text-xs text-gray-400 mt-1 max-w-lg">
            Mettez à jour instantanément la liste des coachs présentés en page d'accueil ou modifiez la bannière promotionnelle de la rentrée. Les changements persistent en mémoire locale.
          </p>
        </div>

        <div className="flex gap-2.5 shrink-0">
          <button
            onClick={onGoHome}
            className="px-4 py-2.5 bg-[#0B1945] hover:bg-blue-900 text-white font-bold text-xs uppercase tracking-wide rounded-xl cursor-pointer transition shadow-sm"
          >
            📋 Voir le Site Public
          </button>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold text-xs uppercase rounded-xl cursor-pointer transition"
          >
            Déconnexion
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Tabs selectors */}
        <div className="lg:col-span-3 space-y-2">
          <button
            onClick={() => { setActiveTab('coaches'); setEditingCoachIdx(null); setIsAddingCoach(false); }}
            className={`w-full p-4 rounded-2xl text-left border flex items-center gap-3 font-sans transition-colors duration-200 cursor-pointer ${
              activeTab === 'coaches'
                ? 'bg-white border-[#1A73E8] text-[#1A73E8] shadow-sm'
                : 'bg-[#fafaf9]/60 border-transparent text-gray-500 hover:bg-white hover:border-gray-250 hover:text-gray-900'
            }`}
          >
            <Users className="w-4.5 h-4.5 shrink-0" />
            <div className="text-left leading-tight">
              <span className="text-xs font-black block tracking-tight">Nos Coachs</span>
              <span className="text-[9px] text-gray-400 block mt-0.5">{coaches.length} coachs enregistrés</span>
            </div>
          </button>

          <button
            onClick={() => { setActiveTab('content'); setEditingCoachIdx(null); setIsAddingCoach(false); }}
            className={`w-full p-4 rounded-2xl text-left border flex items-center gap-3 font-sans transition-colors duration-200 cursor-pointer ${
              activeTab === 'content'
                ? 'bg-white border-[#1A73E8] text-[#1A73E8] shadow-sm'
                : 'bg-[#fafaf9]/60 border-transparent text-gray-500 hover:bg-white hover:border-gray-250 hover:text-gray-900'
            }`}
          >
            <FileText className="w-4.5 h-4.5 shrink-0" />
            <div className="text-left leading-tight">
              <span className="text-xs font-black block tracking-tight">Contenus de Page</span>
              <span className="text-[9px] text-gray-400 block mt-0.5">Phrases, Whatsapp, Chiffres</span>
            </div>
          </button>

          <button
            onClick={() => { setActiveTab('registrations'); setEditingCoachIdx(null); setIsAddingCoach(false); }}
            className={`w-full p-4 rounded-2xl text-left border flex items-center gap-3 font-sans transition-colors duration-200 cursor-pointer ${
              activeTab === 'registrations'
                ? 'bg-white border-[#1A73E8] text-[#1A73E8] shadow-sm'
                : 'bg-[#fafaf9]/60 border-transparent text-gray-500 hover:bg-white hover:border-gray-250 hover:text-gray-900'
            }`}
          >
            <CheckCircle className="w-4.5 h-4.5 shrink-0 text-emerald-500" />
            <div className="text-left leading-tight">
              <span className="text-xs font-black block tracking-tight">Inscriptions (Firebase)</span>
              <span className="text-[9px] text-gray-400 block mt-0.5">
                {isLoadingRegistrations ? 'Chargement...' : `${registrations.length} inscrits`}
              </span>
            </div>
          </button>

          <div className="p-4 bg-blue-50 border border-blue-100/70 rounded-2xl text-[10.5px] text-blue-700 space-y-1.5">
            <p className="font-extrabold flex items-center gap-1 leading-none uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Mode Live actif !
            </p>
            <p className="leading-snug">
              Chaque édition est visible en temps réel. Naviguez vers les autres onglets pour admirer l'affichage immédiat !
            </p>
          </div>
        </div>

        {/* Dynamic Inner Tab panel wrapper */}
        <div className="lg:col-span-9 bg-white border border-gray-150 rounded-3xl p-6 sm:p-8" id="admin-main-viewport">
          
          {/* TAB 1: COACHES LISTING & EDITOR */}
          {activeTab === 'coaches' && (
            <div className="space-y-6" id="coaches-tuning-suite">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 tracking-tight">Gestion des Profils de Formateurs</h3>
                  <p className="text-[11px] text-gray-400">Ajoutez, modifiez ou retirez les fiches des coachs apparaissant à Bingerville.</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleResetCoachesList}
                    className="px-3.5 py-2 bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-600 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser
                  </button>
                  <button
                    onClick={handleAddCoachClick}
                    className="px-3.5 py-2 bg-[#1A73E8] hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Nouveau Coach
                  </button>
                </div>
              </div>

              {/* Add/Edit Coach Form (Collapsible/Conditional) */}
              {(isAddingCoach || editingCoachIdx !== null) && (
                <form onSubmit={handleCoachFormSubmit} className="bg-gray-50/70 border border-gray-150 rounded-2xl p-5 space-y-4" id="coach-edit-form">
                  <h4 className="text-xs font-black text-[#0B1945] uppercase tracking-wider flex items-center gap-1.5">
                    <Edit3 className="w-4 h-4 text-blue-600" />
                    {isAddingCoach ? 'Créer un nouveau profil de coach' : `Modifier les détails de : ${coachForm.name}`}
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Nom Complet</label>
                      <input
                        type="text"
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-200 focus:outline-none focus:border-blue-500 rounded-xl text-xs"
                        placeholder="Ex: Coach Charles"
                        value={coachForm.name}
                        onChange={(e) => setCoachForm({ ...coachForm, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Poste / Spécialisation</label>
                      <input
                        type="text"
                        className="w-full px-3.5 py-2.5 bg-white border border-gray-200 focus:outline-none focus:border-blue-500 rounded-xl text-xs"
                        placeholder="Ex: Mentor Prononciation & Oral"
                        value={coachForm.role}
                        onChange={(e) => setCoachForm({ ...coachForm, role: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block font-sans">Description courte (Bio)</label>
                    <textarea
                      rows={2}
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-200 focus:outline-none focus:border-blue-500 rounded-xl text-xs leading-normal"
                      placeholder="Détaillez le parcours en une à deux phrases."
                      value={coachForm.desc}
                      onChange={(e) => setCoachForm({ ...coachForm, desc: e.target.value })}
                      required
                    />
                  </div>

                  {/* Avatar Picker */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Image de profil (Avatar)</label>
                    <div className="flex items-center gap-3.5">
                      <img
                        src={coachForm.avatar}
                        alt="Current selected avatar"
                        className="w-12 h-12 rounded-full border border-gray-200 object-cover shrink-0 bg-gray-100"
                        referrerPolicy="no-referrer"
                      />
                      <input
                        type="text"
                        className="flex-1 px-3.5 py-2.5 bg-white border border-gray-200 focus:outline-none focus:border-blue-500 rounded-xl text-xs font-mono"
                        placeholder="Coller l'URL d'une image ou cliquez sur les modèles rapides ➔"
                        value={coachForm.avatar}
                        onChange={(e) => setCoachForm({ ...coachForm, avatar: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block">Images suggérées à haute dose :</span>
                      <div className="flex flex-wrap gap-2 pt-1" id="presets-selector">
                        {AVATAR_PRESETS.map((p, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setCoachForm({ ...coachForm, avatar: p })}
                            className={`w-9 h-9 rounded-full overflow-hidden border-2 cursor-pointer ${
                              coachForm.avatar === p ? 'border-blue-500 scale-105' : 'border-transparent opacity-80 hover:opacity-100'
                            }`}
                          >
                            <img src={p} alt={`Preset ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => { setEditingCoachIdx(null); setIsAddingCoach(false); }}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-600 rounded-lg text-xs font-bold transition"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-black uppercase tracking-wider transition flex items-center gap-1 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" /> Sauvegarder
                    </button>
                  </div>
                </form>
              )}

              {/* Coaches Listing table view */}
              <div className="border border-gray-150 rounded-2.5xl overflow-hidden" id="coaches-table-wrapper">
                <table className="w-full text-left border-collapse" id="coaches-table">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-150">
                      <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Coach</th>
                      <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Rôle / Poste</th>
                      <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Biographie courte</th>
                      <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {coaches.map((c, idx) => (
                      <tr key={idx} className="hover:bg-gray-50/50 transition">
                        <td className="p-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <img
                              src={c.avatar}
                              alt={c.name}
                              className="w-10 h-10 rounded-full border border-gray-100 object-cover shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <span className="font-bold text-xs text-gray-900">{c.name}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="inline-flex text-[9.5px] font-extrabold text-blue-700 px-2.5 py-1 bg-blue-50 border border-blue-100/60 rounded-full">
                            {c.role}
                          </span>
                        </td>
                        <td className="p-4 max-w-xs text-[11px] text-gray-400 truncate leading-relaxed">
                          {c.desc}
                        </td>
                        <td className="p-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleEditCoachClick(idx)}
                              className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer transition"
                              title="Modifier"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteCoachClick(idx)}
                              className="p-2 text-gray-500 hover:text-pink-600 hover:bg-pink-50 rounded-lg cursor-pointer transition"
                              title="Supprimer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: GENERAL SITE CONTENT CONFIGURATION */}
          {activeTab === 'content' && (
            <form onSubmit={handleSaveSettings} className="space-y-6" id="site-settings-form">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 tracking-tight">Configuration Pédagogique & Rédactionnelle</h3>
                  <p className="text-[11px] text-gray-400">Modifiez les textes, slogans, contacts, et indicateurs chiffrés du site en un instant.</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleResetSettings}
                    className="px-3.5 py-2 bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-600 rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Valeurs d'origines
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#1A73E8] hover:bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-wider transition flex items-center gap-1 cursor-pointer "
                  >
                    <Save className="w-3.5 h-3.5" /> Enregistrer Tout
                  </button>
                </div>
              </div>

              {/* Visual Category 1: Bannière & En-tête */}
              <div className="space-y-4" id="section-advertisement-config">
                <h4 className="text-xs font-extrabold text-[#0B1945] uppercase tracking-widest border-l-3 border-[#F4A300] pl-2 flex items-center gap-1 text-slate-800">
                  <Layout className="w-4 h-4 text-amber-500 font-bold" />
                  Bannière d'Alerte & Section Hero
                </h4>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                    Texte alerte cohorte (Badge de rentrée)
                  </label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs font-sans leading-normal"
                    value={settingsForm.cohortAlertText}
                    onChange={(e) => setSettingsForm({ ...settingsForm, cohortAlertText: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                    Titre Principal (Hero Headline)
                  </label>
                  <input
                    type="text"
                    className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs font-bold text-gray-800"
                    value={settingsForm.heroTitle}
                    onChange={(e) => setSettingsForm({ ...settingsForm, heroTitle: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                    Sous-titre / Paragraphe de présentation
                  </label>
                  <textarea
                    rows={2}
                    className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs leading-relaxed"
                    value={settingsForm.heroSubtitle}
                    onChange={(e) => setSettingsForm({ ...settingsForm, heroSubtitle: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Visual Category 2: Support WhatsApp & Coordonnées */}
              <div className="space-y-4 pt-4 border-t border-gray-100" id="section-channels-config">
                <h4 className="text-xs font-extrabold text-[#0B1945] uppercase tracking-widest border-l-3 border-[#25D366] pl-2 flex items-center gap-1 text-slate-800">
                  <Phone className="w-4 h-4 text-green-500 font-bold" />
                  WhatsApp Float & Coordonnées à Bingerville
                </h4>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                    Message d'accueil automatique du Conseiller
                  </label>
                  <textarea
                    rows={2}
                    className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs leading-normal"
                    value={settingsForm.whatsappWelcome}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsappWelcome: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Téléphone de l'école (Enregistré)</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs font-mono"
                      value={settingsForm.contactPhone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, contactPhone: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Localisation Physique (Siège)</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs"
                      value={settingsForm.address}
                      onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Visual Category 3: Chiffres Stratégiques (Trust stats) */}
              <div className="space-y-4 pt-4 border-t border-gray-100" id="section-metrics-config">
                <h4 className="text-xs font-extrabold text-[#0B1945] uppercase tracking-widest border-l-3 border-emerald-500 pl-2 flex items-center gap-1 text-slate-800">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  Indicateurs de Confiance chiffrés (Bandeau de Preuve)
                </h4>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block">Apprenants formés</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs font-bold"
                      value={settingsForm.statStudents}
                      onChange={(e) => setSettingsForm({ ...settingsForm, statStudents: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block">Pays d'Afrique</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs font-bold"
                      value={settingsForm.statCountries}
                      onChange={(e) => setSettingsForm({ ...settingsForm, statCountries: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block">Taux satisfaction</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-200 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs font-bold"
                      value={settingsForm.statSatisfaction}
                      onChange={(e) => setSettingsForm({ ...settingsForm, statSatisfaction: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block">Mentors de choc</label>
                    <input
                      type="text"
                      className="w-full px-3.5 py-2.5 bg-gray-50/60 border border-gray-250 focus:bg-white focus:outline-none focus:border-blue-500 rounded-xl text-xs font-bold"
                      value={settingsForm.statCoaches}
                      onChange={(e) => setSettingsForm({ ...settingsForm, statCoaches: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Form trigger submit buttons at the very bottom */}
              <div className="pt-5 border-t border-gray-100 flex items-center justify-between gap-4">
                <span className="text-[10px] text-gray-400 font-medium">Les changements rédigés sont sauvegardés localement.</span>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition shadow-md shadow-emerald-200 cursor-pointer"
                >
                  Confirm & Enregistrer les modifications
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: REGISTRATIONS LISTING (FIREBASE) */}
          {activeTab === 'registrations' && (
            <div className="space-y-6" id="registrations-admin-suite">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 tracking-tight">Suivi des Inscriptions (Firebase Firestore)</h3>
                  <p className="text-[11px] text-gray-400">Inscriptions capturées en temps réel sur la base de données sécurisée de l'application.</p>
                </div>
                <div>
                  <button
                    onClick={fetchRegistrations}
                    disabled={isLoadingRegistrations}
                    className="px-3.5 py-2 bg-gray-50 border border-gray-200 hover:bg-gray-100 text-gray-600 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingRegistrations ? 'animate-spin' : ''}`} />
                    Actualiser
                  </button>
                </div>
              </div>

              {/* Statistics Panel */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="registration-stats">
                <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-center gap-3.5">
                  <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-600">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Total Inscrits</span>
                    <span className="text-xl font-black text-gray-950 font-mono">{registrations.length} étudiants</span>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl flex items-center gap-3.5">
                  <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-600">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Revenu Cumulé</span>
                    <span className="text-xl font-black text-gray-950 font-mono">{totalRevenue.toLocaleString()} FCFA</span>
                  </div>
                </div>

                <div className="p-4 bg-purple-50/50 border border-purple-100 rounded-2xl flex items-center gap-3.5">
                  <div className="p-2.5 bg-purple-500/10 rounded-xl text-purple-600">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">Appels Planifiés</span>
                    <span className="text-xl font-black text-gray-950 font-mono">
                      {registrations.filter(r => r.onboardingCallDate).length} appels
                    </span>
                  </div>
                </div>
              </div>

              {/* Search & Filter Bar */}
              <div className="flex flex-col sm:flex-row gap-3.5 bg-gray-50/50 p-3.5 rounded-2xl border border-gray-150">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    placeholder="Rechercher par nom, email ou téléphone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex gap-2">
                  <select
                    value={filterFormula}
                    onChange={(e) => setFilterFormula(e.target.value)}
                    className="px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                  >
                    <option value="all">Toutes les formules</option>
                    <option value="starter">Starter (19k)</option>
                    <option value="pro">Pro (45k)</option>
                    <option value="premium">Premium (85k)</option>
                  </select>
                </div>
              </div>

              {/* Loader or Table */}
              {isLoadingRegistrations ? (
                <div className="py-12 text-center text-gray-400 text-xs font-semibold flex flex-col items-center gap-2">
                  <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
                  Chargement des inscriptions sécurisées...
                </div>
              ) : filteredRegistrations.length === 0 ? (
                <div className="py-12 text-center text-gray-400 text-xs border border-dashed border-gray-200 rounded-2.5xl bg-gray-50/30">
                  <FileText className="w-8 h-8 mx-auto mb-2.5 text-gray-300" />
                  Aucune inscription ne correspond à vos filtres de recherche.
                </div>
              ) : (
                <div className="border border-gray-150 rounded-2.5xl overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-150">
                          <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Étudiant / Elève</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Niveau Évalué</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Programme & Formule</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Onboarding Call</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400">Date d'inscription</th>
                          <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-gray-400 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 bg-white">
                        {filteredRegistrations.map((reg) => {
                          const prog = PROGRAMS.find(p => p.id === reg.selectedProgramId);
                          return (
                            <tr key={reg.id} className="hover:bg-gray-50/50 transition">
                              <td className="p-4">
                                <div className="leading-tight">
                                  <span className="font-extrabold text-xs text-gray-905 block">{reg.name}</span>
                                  <span className="text-[10.5px] text-gray-400 block mt-0.5">{reg.email}</span>
                                  <span className="text-[10px] text-gray-500 font-mono block mt-1">📞 {reg.phone}</span>
                                </div>
                              </td>
                              <td className="p-4 whitespace-nowrap">
                                <span className="inline-flex text-[10px] font-black text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
                                  Niveau {reg.currentLevel}
                                </span>
                                {reg.estimatedLevel !== reg.currentLevel && (
                                  <span className="text-[9px] text-gray-400 block mt-0.5">Estimé : {reg.estimatedLevel}</span>
                                )}
                              </td>
                              <td className="p-4">
                                <div className="leading-tight max-w-[160px] truncate">
                                  <span className="font-bold text-xs text-gray-900 block truncate" title={prog?.title || reg.selectedProgramId}>
                                    {prog?.title || reg.selectedProgramId}
                                  </span>
                                  <span className="text-[9.5px] font-black text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded inline-block mt-1 uppercase tracking-wider">
                                    {reg.selectedFormula}
                                  </span>
                                </div>
                              </td>
                              <td className="p-4 whitespace-nowrap">
                                {reg.onboardingCallDate ? (
                                  <div className="flex items-start gap-1.5 text-xs">
                                    <Calendar className="w-3.5 h-3.5 text-[#F4A300] shrink-0 mt-0.5" />
                                    <div className="leading-none">
                                      <span className="font-bold text-gray-800 block text-[11px]">{reg.onboardingCallDate}</span>
                                      <span className="text-[9.5px] text-gray-400 block mt-1">Heure : {reg.onboardingCallTime} (GMT)</span>
                                    </div>
                                  </div>
                                ) : (
                                  <span className="text-[10px] text-gray-400 font-semibold italic">Non planifié</span>
                                )}
                              </td>
                              <td className="p-4 text-[10px] font-mono text-gray-400 whitespace-nowrap">
                                {formatFirestoreDate(reg.createdAt)}
                              </td>
                              <td className="p-4 text-right whitespace-nowrap">
                                <button
                                  onClick={() => handleDeleteRegistration(reg.id, reg.name)}
                                  className="p-2 text-gray-400 hover:text-pink-600 hover:bg-pink-50 rounded-lg cursor-pointer transition"
                                  title="Supprimer l'inscription"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}


        </div>
      </div>
    </div>
  );
}
