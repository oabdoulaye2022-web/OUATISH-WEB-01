import React, { useState } from 'react';
import { PROGRAMS } from '../data';
import { UserProfile, EnglishLevel } from '../types';
import { Check, ArrowRight, ArrowLeft, Loader2, Calendar, Phone, Mail, Award, CreditCard, Shield, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LevelQuiz from './LevelQuiz';
import { db, collection, addDoc, doc, updateDoc, Timestamp } from '../firebase';

interface PaymentSimulatorProps {
  onSuccess?: (profile: UserProfile) => void;
  initialProgramId?: string;
}

export default function PaymentSimulator({ onSuccess, initialProgramId }: PaymentSimulatorProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    email: '',
    phone: '',
    currentLevel: 'A1',
    estimatedLevel: 'A2',
    objective: 'Amélioration professionnelle & prise de parole',
    selectedProgramId: initialProgramId || PROGRAMS[0].id,
    selectedFormula: 'pro'
  });

  const [paymentMethod, setPaymentMethod] = useState<'wave' | 'orange' | 'mtn' | 'moov' | 'card'>('wave');
  const [mmPhone, setMmPhone] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [paymentDone, setPaymentDone] = useState(false);

  // For planning onboarding call in Step 5
  const [selectedDate, setSelectedDate] = useState('2026-06-18');
  const [selectedTime, setSelectedTime] = useState('10:00');
  const [registrationDocId, setRegistrationDocId] = useState<string | null>(null);

  const handleUpdateOnboardingCall = async (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    if (registrationDocId) {
      try {
        const docRef = doc(db, 'registrations', registrationDocId);
        await updateDoc(docRef, {
          onboardingCallDate: date,
          onboardingCallTime: time
        });
        console.log('Onboarding call updated in Firestore:', date, time);
      } catch (error) {
        console.error('Error updating onboarding call in Firestore:', error);
      }
    }
  };

  const selectedProgram = PROGRAMS.find(p => p.id === profile.selectedProgramId) || PROGRAMS[0];

  // Map formula to prices in FCFA based on specs
  const getFormulaPrice = (formula: string): { amount: number; label: string } => {
    switch (formula) {
      case 'starter': return { amount: 19000, label: '15 000 - 25 000 FCFA / mois' };
      case 'pro': return { amount: 45000, label: '35 000 - 55 000 FCFA / mois' };
      case 'premium': return { amount: 85000, label: '75 000 - 100 000 FCFA / mois' };
      case 'enterprise': return { amount: 0, label: 'Sur devis institutionnel' };
      default: return { amount: 35000, label: '35 000 FCFA / mois' };
    }
  };

  const selectedPriceInfo = getFormulaPrice(profile.selectedFormula);

  const handleNextStep = () => {
    // Basic validation
    if (step === 2) {
      if (!profile.name || !profile.email || !profile.phone) {
        alert('Veuillez remplir tous les champs de contactobligatoires.');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  // Callback when Level Test finishes inside Step 3
  const handleQuizFinish = (evaluatedLevel: EnglishLevel) => {
    setProfile(prev => ({
      ...prev,
      currentLevel: evaluatedLevel,
      estimatedLevel: evaluatedLevel
    }));
    // Auto advance after quiz finish
    setTimeout(() => {
      setStep(4);
    }, 1500);
  };

  const handleSkipQuiz = () => {
    setStep(4);
  };

  const triggerMobileMoneyPayment = () => {
    if (!mmPhone) {
      alert('Veuillez entrer votre numéro de téléphone.');
      return;
    }
    setIsProcessingPayment(true);
    // Simulate push OTP code
    setTimeout(() => {
      setIsProcessingPayment(false);
      setOtpSent(true);
    }, 2000);
  };

  const confirmOtp = async () => {
    if (!otpCode || otpCode.length < 4) {
      alert('Veuillez entrer un code OTP valide à 4 chiffres.');
      return;
    }
    setIsProcessingPayment(true);
    
    try {
      // Save registration directly to Firebase Firestore
      const docRef = await addDoc(collection(db, 'registrations'), {
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        currentLevel: profile.currentLevel,
        estimatedLevel: profile.estimatedLevel,
        objective: profile.objective,
        selectedProgramId: profile.selectedProgramId,
        selectedFormula: profile.selectedFormula,
        paymentStatus: 'completed',
        paymentMethod: paymentMethod,
        createdAt: Timestamp.now(),
        onboardingCallDate: selectedDate,
        onboardingCallTime: selectedTime
      });
      
      setRegistrationDocId(docRef.id);
      setIsProcessingPayment(false);
      setPaymentDone(true);
      setStep(5);
      if (onSuccess) {
        onSuccess(profile);
      }
    } catch (error: any) {
      console.error('Error saving registration to Firestore:', error);
      // Fallback so the user is not blocked
      setIsProcessingPayment(false);
      setPaymentDone(true);
      setStep(5);
      if (onSuccess) {
        onSuccess(profile);
      }
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden max-w-4xl mx-auto" id="conversion-funnel-container">
      {/* Funnel Progress Indicator Header */}
      <div className="bg-[#0B1945] p-5 sm:p-6 text-white text-center relative" id="funnel-header">
        <div className="absolute top-4 left-4 sm:left-6">
          {step > 1 && step < 5 && (
            <button
              onClick={handlePrevStep}
              className="text-gray-400 hover:text-white transition flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </button>
          )}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#F4A300]">
          TUNNEL D'INSCRIPTION & DIAGNOSTIC DIRECT
        </span>
        <h2 className="text-xl sm:text-2xl font-black tracking-tight mt-1">
          {step === 1 && '1. Votre Programme & Formule'}
          {step === 2 && '2. Informations Personnelles'}
          {step === 3 && '3. Évaluation de Niveau en Ligne'}
          {step === 4 && '4. Validation & Paiement Sécurisé'}
          {step === 5 && '🌟 Inscription Confirmée !'}
        </h2>
        
        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-4" id="funnel-dots">
          {[1, 2, 3, 4, 5].map(val => (
            <span
              key={val}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                step === val
                  ? 'w-8 bg-[#F4A300]'
                  : step > val
                  ? 'w-4 bg-emerald-500'
                  : 'w-2.5 bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-6 sm:p-8" id="funnel-body">
        <AnimatePresence mode="wait">
          {/* STEP 1: Program & Formula Selection */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              key="step-1"
              className="space-y-6"
            >
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Sélectionnez votre programme :
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="program-select-grid">
                  {PROGRAMS.map(prog => (
                    <button
                      key={prog.id}
                      onClick={() => setProfile(prev => ({ ...prev, selectedProgramId: prog.id }))}
                      className={`p-4 text-left border-2 rounded-xl transition duration-200 cursor-pointer flex flex-col justify-between ${
                        profile.selectedProgramId === prog.id
                          ? 'border-[#1A73E8] bg-blue-50/20'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-extrabold text-sm text-gray-900 font-sans">{prog.title}</span>
                          {profile.selectedProgramId === prog.id && <Check className="w-4 h-4 text-[#1A73E8]" />}
                        </div>
                        <p className="text-[11px] text-gray-400 mb-2 leading-relaxed">{prog.shortDesc}</p>
                      </div>
                      <span className="text-[10px] font-bold text-gray-900 bg-gray-100 px-2 py-0.5 rounded">
                        Durée : {prog.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Choisissez votre formule d'apprentissage :
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" id="formula-select-grid">
                  {/* Starter Formule */}
                  <button
                    onClick={() => setProfile(prev => ({ ...prev, selectedFormula: 'starter' }))}
                    className={`p-4 border-2 rounded-xl text-left transition duration-200 cursor-pointer ${
                      profile.selectedFormula === 'starter'
                        ? 'border-[#1A73E8] bg-blue-50/20 ring-2 ring-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="block text-xs font-extrabold text-gray-400 uppercase">Starter</span>
                    <span className="block text-lg font-black text-gray-900 font-mono mt-1">19 000 FCFA</span>
                    <span className="block text-[10px] text-gray-400 mb-3">/ par mois</span>
                    <ul className="text-[10.5px] text-gray-500 space-y-1.5">
                      <li className="flex items-center gap-1">✓ Cours vidéo inclus</li>
                      <li className="flex items-center gap-1">✓ Groupe Telegram</li>
                      <li className="flex items-center gap-1">✓ 1 session live/semaine</li>
                    </ul>
                  </button>

                  {/* Pro Formule */}
                  <button
                    onClick={() => setProfile(prev => ({ ...prev, selectedFormula: 'pro' }))}
                    className={`p-4 border-2 rounded-xl text-left transition duration-200 cursor-pointer relative overflow-hidden ${
                      profile.selectedFormula === 'pro'
                        ? 'border-[#F4A300] bg-amber-50/10 ring-2 ring-amber-100'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="absolute -top-1 -right-4 bg-[#F4A300] text-[#0B1945] font-black text-[7px] tracking-widest px-4 py-1.5 rotate-45 uppercase">Best</span>
                    <span className="block text-xs font-extrabold text-[#F4A300] uppercase">Pro</span>
                    <span className="block text-lg font-black text-gray-900 font-mono mt-1">45 000 FCFA</span>
                    <span className="block text-[10px] text-gray-400 mb-3">/ par mois</span>
                    <ul className="text-[10.5px] text-gray-500 space-y-1.5">
                      <li className="flex items-center gap-1 font-semibold text-gray-700">✓ Starter + Coach dédié</li>
                      <li className="flex items-center gap-1">✓ 2 sessions live/semaine</li>
                      <li className="flex items-center gap-1">✓ Correction audio vocale</li>
                    </ul>
                  </button>

                  {/* Premium Formule */}
                  <button
                    onClick={() => setProfile(prev => ({ ...prev, selectedFormula: 'premium' }))}
                    className={`p-4 border-2 rounded-xl text-left transition duration-200 cursor-pointer ${
                      profile.selectedFormula === 'premium'
                        ? 'border-[#1A73E8] bg-blue-50/20'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="block text-xs font-extrabold text-purple-600 uppercase">Premium</span>
                    <span className="block text-lg font-black text-gray-900 font-mono mt-1">85 000 FCFA</span>
                    <span className="block text-[10px] text-gray-400 mb-3">/ par mois</span>
                    <ul className="text-[10.5px] text-gray-500 space-y-1.5">
                      <li className="flex items-center gap-1 font-semibold text-pink-700">✓ Pro + Cours Indiv</li>
                      <li className="flex items-center gap-1">✓ Préparation TOEIC/TOEFL</li>
                      <li className="flex items-center gap-1">✓ Mentoring d'affaires</li>
                    </ul>
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50 flex justify-end">
                <button
                  onClick={handleNextStep}
                  className="bg-[#0B1945] hover:bg-[#F4A300] hover:text-[#0B1945] text-white font-extrabold text-sm py-3.5 px-8 rounded-xl transition duration-300 flex items-center gap-2 cursor-pointer shadow-md"
                >
                  Continuer
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Profile & Objective Details */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              key="step-2"
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    Nom Complet *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Kouame Koffi"
                    value={profile.name}
                    onChange={e => setProfile(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1A73E8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    Adresse Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Votre email professionnel ou personnel"
                    value={profile.email}
                    onChange={e => setProfile(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1A73E8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    Numéro de Téléphone (WhatsApp de préf.) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Ex: +225 07 49 41 61 50"
                    value={profile.phone}
                    onChange={e => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1A73E8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    Comment estimez-vous votre niveau actuel ?
                  </label>
                  <select
                    value={profile.estimatedLevel}
                    onChange={e => setProfile(prev => ({ ...prev, estimatedLevel: e.target.value as EnglishLevel }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-[#1A73E8]"
                  >
                    <option value="A1">Débutant complet (A1)</option>
                    <option value="A2">Élémentaire (A2)</option>
                    <option value="B1">Intermédiaire modéré (B1)</option>
                    <option value="B2">Familiarisé / Commercial (B2)</option>
                    <option value="C1">Avancé professionnel (C1)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                  Quel est votre objectif principal avec l'anglais ?
                </label>
                <textarea
                  rows={3}
                  value={profile.objective}
                  onChange={e => setProfile(prev => ({ ...prev, objective: e.target.value }))}
                  placeholder="Ex: Réussir mes entretiens d'embauche internationaux, immigrer au Canada, ou me sentir libre de voyager sans stress..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#1A73E8]"
                />
              </div>

              <div className="pt-4 border-t border-gray-50 flex justify-end">
                <button
                  onClick={handleNextStep}
                  className="bg-[#0B1945] hover:bg-[#F4A300] hover:text-[#0B1945] text-white font-extrabold text-sm py-3.5 px-8 rounded-xl transition duration-300 flex items-center gap-2 cursor-pointer shadow-md"
                >
                  Suivant
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Level Quiz Assessment */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              key="step-3"
            >
              <div className="text-center max-w-lg mx-auto mb-6">
                <span className="inline-block p-2 bg-[#FAF5FF] border border-purple-100 rounded-full mb-3">
                  <Award className="w-6 h-6 text-purple-600" />
                </span>
                <h3 className="text-lg font-black text-gray-900 font-sans">
                  Faites évaluer votre niveau maintenant !
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed mt-1">
                  Ce test rapide en 10 questions adaptera automatiquement votre programme et validera votre premier certificat d'onboarding. Vous pouvez aussi passer cette étape pour payer directement.
                </p>
                <button
                  onClick={handleSkipQuiz}
                  className="text-[11px] font-bold text-gray-400 hover:text-gray-900 underline mt-2 block mx-auto cursor-pointer"
                >
                  Passer cette étape d\'évaluation et s'inscrire directement
                </button>
              </div>

              {/* Embed our high-fidelity LevelQuiz directly */}
              <div className="border border-purple-50 rounded-2xl bg-[#FCFBFF] p-4 sm:p-6 shadow-sm">
                <LevelQuiz onFinishQuiz={handleQuizFinish} inlineDisplay={true} />
              </div>
            </motion.div>
          )}

          {/* STEP 4: Checkout Process & Payment Simulator */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              key="step-4"
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="checkout-grid">
                {/* Order Summary */}
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5" id="order-summary-box">
                  <span className="text-[10px] font-black text-[#F4A300] uppercase tracking-wider block mb-1">
                    RÉCAPITULATIF DE COMMANDE
                  </span>
                  <h4 className="font-extrabold text-base text-gray-900 leading-snug">
                    {selectedProgram.title}
                  </h4>
                  <p className="text-[11px] text-gray-400 mt-1">{selectedProgram.format}</p>

                  <div className="space-y-2 mt-4 pt-4 border-t border-gray-100 whitespace-nowrap text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Formule choisie :</span>
                      <span className="font-bold capitalize text-gray-900">{profile.selectedFormula}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Niveau évalué/estimé :</span>
                      <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md text-[10px]">
                        Niveau {profile.currentLevel}
                      </span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-dashed border-gray-200">
                      <span className="font-bold text-gray-900">Total à payer ce jour :</span>
                      <span className="font-black text-base text-gray-900 font-mono">
                        {selectedPriceInfo.amount.toLocaleString()} FCFA
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-2.5 text-[11px] text-emerald-800 leading-relaxed">
                    <Shield className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-emerald-950">Paiement 100% Sécurisé</span>
                      Intégration de passerelles d'Afrique de l'Ouest. Aucun frais caché.
                    </div>
                  </div>
                </div>

                {/* Secure Payment Options */}
                <div className="space-y-4">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                    Moyen de Paiement Préféré :
                  </label>

                  <div className="grid grid-cols-2 gap-2" id="payment-method-selectors">
                    <button
                      onClick={() => { setPaymentMethod('wave'); setOtpSent(false); }}
                      className={`p-3.5 border-2 rounded-xl text-center font-bold text-xs font-sans transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        paymentMethod === 'wave' ? 'border-[#06B6D4] bg-[#ECFEFF] text-[#0891B2]' : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full bg-blue-400 text-white font-black text-[10px] flex items-center justify-center">W</span>
                      Wave Money
                    </button>

                    <button
                      onClick={() => { setPaymentMethod('orange'); setOtpSent(false); }}
                      className={`p-3.5 border-2 rounded-xl text-center font-bold text-xs font-sans transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        paymentMethod === 'orange' ? 'border-[#F97316] bg-[#FFF7ED] text-[#EA580C]' : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-md bg-orange-600 text-white font-black text-[10px] flex items-center justify-center">O</span>
                      Orange Money
                    </button>

                    <button
                      onClick={() => { setPaymentMethod('mtn'); setOtpSent(false); }}
                      className={`p-3.5 border-2 rounded-xl text-center font-bold text-xs font-sans transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        paymentMethod === 'mtn' ? 'border-[#EAB308] bg-[#FEFCE8] text-[#CA8A04]' : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full bg-yellow-400 text-black font-black text-[10px] flex items-center justify-center">M</span>
                      MTN MoMo
                    </button>

                    <button
                      onClick={() => { setPaymentMethod('moov'); setOtpSent(false); }}
                      className={`p-3.5 border-2 rounded-xl text-center font-bold text-xs font-sans transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                        paymentMethod === 'moov' ? 'border-[#10B981] bg-[#ECFDF5] text-[#059669]' : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-md bg-emerald-600 text-white font-black text-[10px] flex items-center justify-center">Moov</span>
                      Moov Money
                    </button>
                  </div>

                  {!otpSent ? (
                    <div className="space-y-3 pt-2" id="phone-input bg-gray-50 p-4 rounded-2xl border-2">
                      <label className="block text-[11px] font-bold text-gray-500">
                        Entrez votre numéro de compte Mobile Money :
                      </label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                          <input
                            type="tel"
                            placeholder="Ex: 07 49 41 61 50"
                            value={mmPhone}
                            onChange={e => setMmPhone(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-600 font-mono"
                          />
                        </div>
                        <button
                          onClick={triggerMobileMoneyPayment}
                          disabled={isProcessingPayment || !mmPhone}
                          className="px-5 bg-blue-600 text-white font-bold text-xs rounded-xl hover:bg-blue-700 disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shrink-0"
                        >
                          {isProcessingPayment ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            'Payer'
                          )}
                        </button>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1">
                        Un SMS push de confirmation de paiement vous sera envoyé sur votre téléphone pour confirmer la transaction.
                      </p>
                    </div>
                  ) : (
                    <div className="bg-amber-50/50 border border-amber-200 rounded-2xl p-4 space-y-3" id="otp-input-area">
                      <span className="block text-[11px] font-bold text-amber-900">
                        Code d'autorisation envoyé !
                      </span>
                      <p className="text-[10.5px] text-amber-800 leading-relaxed">
                        Saisissez le code de validation à 4 chiffres à titre sécuritaire pour simuler la re-autorisation de transaction :
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          maxLength={4}
                          placeholder="Code OTP (Ex: 1234)"
                          value={otpCode}
                          onChange={e => setOtpCode(e.target.value)}
                          className="w-40 px-4 py-2 text-center text-lg font-bold font-mono tracking-widest border border-amber-300 rounded-xl focus:outline-none focus:border-amber-500"
                        />
                        <button
                          onClick={confirmOtp}
                          disabled={isProcessingPayment || otpCode.length < 4}
                          className="px-5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer"
                        >
                          {isProcessingPayment ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            'Confirmer'
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Success & Auto-Onboard Planning */}
          {step === 5 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              key="step-5"
              className="text-center space-y-6 py-4"
            >
              <div className="inline-flex p-4 bg-emerald-50 rounded-full mb-1">
                <Sparkles className="w-12 h-12 text-emerald-500" />
              </div>

              <div>
                <h3 className="text-2.5xl font-black text-gray-900 font-sans tracking-tight">
                  Bienvenue chez Ouattish, {profile.name} !
                </h3>
                <p className="text-sm text-gray-500 max-w-md mx-auto mt-2 leading-relaxed">
                  Votre paiement a été validé avec succès. Un email récapitulatif contenant vos accès de connexion a été envoyé à <strong className="text-gray-900 font-bold">{profile.email}</strong>.
                </p>
              </div>

              {/* Autonomus Call Scheduler */}
              <div className="bg-blue-50/40 border border-blue-100 rounded-3xl p-5 max-w-xl mx-auto text-left" id="onboarding-scheduler">
                <div className="flex gap-2.5 mb-3">
                  <Calendar className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-extrabold text-sm block text-blue-950 font-sans">
                      Dernière étape : Planifiez votre appel d'orientation (Onboarding Call)
                    </span>
                    <p className="text-[11.5px] text-blue-800 leading-relaxed">
                      Un de nos coachs référents (Coach Ouatt ou Coach Easy) prendra contact avec vous pendant 15 minutes pour finaliser votre calendrier et valider l'accès à votre espace d'immersion orale.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Date de l'appel :</label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={e => handleUpdateOnboardingCall(e.target.value, selectedTime)}
                      className="w-full px-4 py-2.5 text-xs font-semibold bg-white border border-gray-200 rounded-xl focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Heure de l'appel (GMT) :</label>
                    <select
                      value={selectedTime}
                      onChange={e => handleUpdateOnboardingCall(selectedDate, e.target.value)}
                      className="w-full px-4 py-2.5 text-xs font-semibold bg-white border border-gray-200 rounded-xl focus:outline-none"
                    >
                      <option value="09:00">09:00 GMT (Matin)</option>
                      <option value="10:00">10:00 GMT (Matin)</option>
                      <option value="12:30">12:30 GMT (Midi)</option>
                      <option value="15:00">15:00 GMT (Après-midi)</option>
                      <option value="18:00">18:00 GMT (Soirée)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-[11px] text-gray-400 mb-4">
                  Vous pouvez accéder dès maintenant à votre espace apprenant temporaire (LMS) ci-dessus.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
