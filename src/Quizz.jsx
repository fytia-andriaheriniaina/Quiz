import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import './index.css'

const DryJanuaryQuiz = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [isReturning, setIsReturning] = useState(false);
  const [questionPath, setQuestionPath] = useState(['q1']);
  const [showIntro, setShowIntro] = useState(true);

  const questionData = {
    q1: {
      text: "Avez-vous déjà utilisé un bracelet anti-alcool auparavant ?",
      options: [
        { value: "yes", text: "Oui, j'en ai déjà utilisé" },
        { value: "no", text: "Non, jamais" },
        { value: "heard", text: "J'en ai entendu parler mais jamais essayé" }
      ]
    },
    newCustomer: {
      q2: {
        text: "Quelle est votre consommation d'alcool moyenne ?",
        options: [
          { value: "occasional", text: "Occasionnelle (1-2 fois par mois)" },
          { value: "regular", text: "Régulière (1-2 fois par semaine)" },
          { value: "frequent", text: "Fréquente (3-5 fois par semaine)" },
          { value: "daily", text: "Quotidienne" }
        ]
      },
      q3: {
        text: "Dans quelles situations buvez-vous le plus souvent ?",
        options: [
          { value: "social", text: "Soirées / sorties" },
          { value: "stress", text: "Stress / anxiété" },
          { value: "routine", text: "Routines quotidiennes" },
          { value: "loneliness", text: "Solitude / ennui" },
          { value: "other", text: "Autre" }
        ]
      },
      q4: {
        text: "Avez-vous déjà essayé de réduire ou arrêter ?",
        options: [
          { value: "success", text: "Oui, et j'ai réussi" },
          { value: "relapse", text: "Oui, mais j'ai rechuté" },
          { value: "never", text: "Non, jamais" },
          { value: "willing", text: "J'aimerais essayer" }
        ]
      },
      q5: {
        text: "Lorsque vous décidez de ne pas boire, cela se passe comment ?",
        options: [
          { value: "easy", text: "Facile, aucun problème" },
          { value: "hard", text: "Difficile mais possible" },
          { value: "veryhard", text: "Très difficile" },
          { value: "impossible", text: "Impossible sans aide" }
        ]
      },
      q6: {
        text: "Quelle est votre principale motivation ?",
        options: [
          { value: "health", text: "Santé" },
          { value: "family", text: "Famille / enfants" },
          { value: "budget", text: "Budget" },
          { value: "control", text: "Perte de contrôle" },
          { value: "other", text: "Autre" }
        ]
      },
      q7: {
        text: "Êtes-vous sensible aux bracelets énergétiques / aimants / solutions naturelles ?",
        options: [
          { value: "yes", text: "Oui, totalement" },
          { value: "never", text: "Je n'ai jamais essayé" },
          { value: "skeptic", text: "Je suis sceptique mais ouvert(e)" }
        ]
      },
      q8: {
        text: "Préférez-vous une méthode…",
        options: [
          { value: "discreet", text: "Discrète" },
          { value: "fast", text: "Rapide" },
          { value: "natural", text: "Naturelle" },
          { value: "longterm", text: "Long terme" }
        ]
      }
    },
    returningCustomer: {
      q2b: {
        text: "Quel modèle/puissance de bracelet aviez-vous ?",
        options: [
          { value: "weak", text: "Faible puissance" },
          { value: "standard", text: "Standard" },
          { value: "strong", text: "Forte puissance" },
          { value: "unknown", text: "Je ne sais plus" }
        ]
      },
      q3b: {
        text: "L'avez-vous utilisé correctement ?",
        options: [
          { value: "daily", text: "Oui, tous les jours" },
          { value: "sometimes", text: "Uniquement ponctuellement" },
          { value: "rarely", text: "Pas vraiment" },
          { value: "unsure", text: "Je ne sais pas si je l'utilisais bien" }
        ]
      },
      q4b: {
        text: "L'avez-vous mis dans l'eau ? (très important)",
        options: [
          { value: "yes", text: "Oui" },
          { value: "no", text: "Non" },
          { value: "maybe", text: "Je pense que oui mais pas sûr(e)" }
        ]
      },
      q5b: {
        text: "Avez-vous ressenti un effet ?",
        options: [
          { value: "strong", text: "Oui, très fort" },
          { value: "mild", text: "Oui, un peu" },
          { value: "no", text: "Non" },
          { value: "unsure", text: "Je ne sais pas" }
        ]
      },
      q6b: {
        text: "Votre objectif aujourd'hui ?",
        options: [
          { value: "restart", text: "Recommencer" },
          { value: "reinforce", text: "Renforcer l'effet" },
          { value: "magnets", text: "Tester les aimants anti-envies" },
          { value: "stronger", text: "Prendre un bracelet plus puissant" },
          { value: "support", text: "Avoir un suivi personnalisé" }
        ]
      }
    },
    qfinal: {
      text: "Avez-vous parfois des envies soudaines difficiles à contrôler ?",
      options: [
        { value: "veryoften", text: "Oui, très souvent" },
        { value: "sometimes", text: "Parfois" },
        { value: "rarely", text: "Rarement" },
        { value: "never", text: "Jamais" }
      ]
    }
  };

  const startQuiz = () => {
    setShowIntro(false);
  };

  const buildPath = (returning) => {
    const path = ['q1'];
    if (returning) {
      path.push('q2b', 'q3b', 'q4b', 'q5b', 'q6b');
    } else {
      path.push('q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8');
    }
    path.push('qfinal');
    setQuestionPath(path);
  };

  const selectOption = (qid, value) => {
    setAnswers(prev => ({ ...prev, [qid]: value }));
    
    if (qid === 'q1') {
      const returning = value === 'yes';
      setIsReturning(returning);
      buildPath(returning);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questionPath.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const previousQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const getCurrentQuestion = () => {
    const qid = questionPath[currentIndex];
    if (qid === 'q1') return questionData.q1;
    if (qid === 'qfinal') return questionData.qfinal;
    return isReturning ? questionData.returningCustomer[qid] : questionData.newCustomer[qid];
  };

  const calculateProfile = () => {
    if (isReturning) {
      const waterDamage = answers.q4b === 'yes' || answers.q4b === 'maybe';
      const weakBracelet = answers.q2b === 'weak';
      const noEffect = answers.q5b === 'no';
      const wantsUpgrade = answers.q6b === 'stronger' || answers.q6b === 'reinforce';

      if (waterDamage) {
        return {
          icon: "⚠️",
          title: "Remplacement Recommandé",
          bracelet: "Nouveau bracelet (le vôtre a été endommagé)",
          complement: "Protection imperméable + Guide d'utilisation complet",
          message: "L'eau endommage irrémédiablement les propriétés magnétiques du bracelet. Un nouveau bracelet vous permettra de retrouver toute l'efficacité du traitement."
        };
      }

      if (weakBracelet || noEffect || wantsUpgrade) {
        return {
          icon: "📈",
          title: "Montée en Puissance",
          bracelet: "Bracelet Haute Puissance (upgrade)",
          complement: "Aimants de renforcement + Chargeur optimisé",
          message: "Passez au niveau supérieur pour des résultats encore plus significatifs. Le bracelet haute puissance combiné aux aimants anti-envies vous donnera le boost nécessaire."
        };
      }

      return {
        icon: "✨",
        title: "Optimisation Continue",
        bracelet: "Votre bracelet actuel (bien utilisé)",
        complement: "Ajoutez les aimants anti-envies pour booster",
        message: "Vous êtes sur la bonne voie ! Votre utilisation est correcte. Les aimants anti-envies soudaines viendront compléter parfaitement votre routine."
      };
    } else {
      const consumptionScore = 
        answers.q2 === 'daily' ? 3 : 
        answers.q2 === 'frequent' ? 2 : 
        answers.q2 === 'regular' ? 1 : 0;

      const difficultyScore = 
        answers.q5 === 'impossible' ? 3 : 
        answers.q5 === 'veryhard' ? 2 : 
        answers.q5 === 'hard' ? 1 : 0;

      const cravingsScore = 
        answers.qfinal === 'veryoften' ? 2 : 
        answers.qfinal === 'sometimes' ? 1 : 0;

      const totalScore = consumptionScore + difficultyScore + cravingsScore;

      if (totalScore >= 6) {
        return {
          icon: "🔥",
          title: "Profil Action Intensive",
          bracelet: "Bracelet Ultra Power (haute intensité)",
          complement: "Aimants anti-envies + Chargeur + Routine journalière complète",
          message: "Objectif : Réduction immédiate des envies et stabilisation durable. Vous avez besoin d'un accompagnement complet et puissant."
        };
      }

      if (totalScore >= 3) {
        return {
          icon: "🎯",
          title: "Profil Soutien Solide",
          bracelet: "Bracelet Haute Puissance",
          complement: "Aimants anti-envies fortement recommandés",
          message: "Vous avez besoin d'un soutien constant et puissant pour réduire vos envies efficacement."
        };
      }

      return {
        icon: "💪",
        title: "Profil Motivation Forte",
        bracelet: "Bracelet Power Standard",
        complement: "Option aimants conseillée pour les moments difficiles",
        message: "Vous êtes très motivé(e) ! Un accompagnement léger et régulier suffira pour atteindre vos objectifs."
      };
    }
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setAnswers({});
    setShowResult(false);
    setIsReturning(false);
    setQuestionPath(['q1']);
    setShowIntro(true);
  };

  const progress = ((currentIndex + 1) / questionPath.length) * 100;
  const currentQuestion = getCurrentQuestion();
  const currentQid = questionPath[currentIndex];

  if (showIntro) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 p-4 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>
        
        <div className="max-w-4xl w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-12 relative z-10 animate-fadeIn">
          <div className="text-center">
            <div className="text-7xl mb-6 animate-bounce">🎯</div>
            <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
              Quiz Spécial Dry January
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Découvrez votre profil et recevez une recommandation 100% personnalisée<br/>
              pour réduire ou stopper votre consommation d'alcool.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12 text-left">
              {[
                { emoji: "📊", title: "Évaluation précise", desc: "Diagnostic de votre niveau de dépendance" },
                { emoji: "💎", title: "Recommandation sur-mesure", desc: "Bracelet adapté à votre profil" },
                { emoji: "🎯", title: "Solution personnalisée", desc: "Bracelet + Aimants + Chargeur" },
                { emoji: "✨", title: "Suivi optimisé", desc: "Conseils d'utilisation inclus" }
              ].map((item, i) => (
                <div key={i} className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-2xl border-l-4 border-purple-500 transform hover:translate-x-2 transition-all">
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <h3 className="text-lg font-bold text-purple-600 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 rounded-full text-gray-900 font-semibold mb-8">
              ⏱️ Moins de 2 minutes • ⚡ Résultats immédiats
            </div>

            <button
              onClick={startQuiz}
              className="w-full md:w-auto px-12 py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-bold rounded-full shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all uppercase tracking-wider"
            >
              Commencer le Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    const profile = calculateProfile();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 p-4 flex items-center justify-center">
        <div className="max-w-3xl w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-12">
          <div className="text-center">
            <div className="text-7xl mb-6 animate-bounce">{profile.icon}</div>
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-8">
              Votre Diagnostic Personnalisé
            </h2>

            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl border-l-8 border-purple-600 mb-8 text-left shadow-xl">
              <h3 className="text-3xl font-bold text-purple-600 mb-6">{profile.title}</h3>
              
              <div className="space-y-4">
                <div className="bg-white p-5 rounded-xl shadow-md">
                  <h4 className="text-indigo-600 font-bold text-lg mb-2">💎 Recommandation principale</h4>
                  <p className="text-gray-800 font-semibold text-lg">{profile.bracelet}</p>
                </div>

                <div className="bg-white p-5 rounded-xl shadow-md">
                  <h4 className="text-indigo-600 font-bold text-lg mb-2">✨ Complément suggéré</h4>
                  <p className="text-gray-800 font-semibold text-lg">{profile.complement}</p>
                </div>

                <div className="bg-white p-5 rounded-xl border-l-4 border-yellow-400 shadow-md">
                  <p className="text-gray-700 text-lg leading-relaxed">{profile.message}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-2xl border-l-4 border-orange-500 mb-8 flex items-start gap-4 text-left">
              <div className="text-4xl flex-shrink-0">💡</div>
              <div>
                <h4 className="text-orange-600 font-bold text-lg mb-2">Conseil important :</h4>
                <p className="text-gray-700 leading-relaxed">
                  Pour une efficacité optimale, portez votre bracelet quotidiennement et ne le mettez <strong>jamais dans l'eau</strong>. Les aimants se placent sur les points d'acupression lors des envies soudaines.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={restartQuiz}
                className="flex-1 px-8 py-4 bg-gray-200 text-gray-700 rounded-full font-bold hover:bg-gray-300 transition-all uppercase tracking-wide"
              >
                Refaire le quiz
              </button>
              <button
                className="flex-1 px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-bold shadow-xl hover:shadow-purple-500/50 hover:scale-105 transition-all uppercase tracking-wide"
              >
                Voir les produits 🛒
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 p-4 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-10">
        <div className="flex justify-between text-sm font-semibold text-gray-600 mb-3">
          <span>Question {currentIndex + 1} sur {questionPath.length}</span>
          <span className="text-purple-600">{Math.round(progress)}%</span>
        </div>
        
        <div className="h-2 bg-gray-200 rounded-full mb-8 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full transition-all duration-500 shadow-lg"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mb-8">
          <span className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold mb-4">
            Question {currentIndex + 1}
          </span>
          <h2 className="text-3xl font-bold text-gray-800 mb-8 leading-tight">
            {currentQuestion.text}
          </h2>

          <div className="space-y-4">
            {currentQuestion.options.map((option) => (
              <button
                key={option.value}
                onClick={() => selectOption(currentQid, option.value)}
                className={`w-full text-left p-5 rounded-2xl border-3 font-semibold text-lg transition-all ${
                  answers[currentQid] === option.value
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-600 shadow-2xl scale-105'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-purple-400 hover:translate-x-2 hover:shadow-xl'
                }`}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          {currentIndex > 0 && (
            <button
              onClick={previousQuestion}
              className="flex items-center gap-2 px-8 py-4 bg-gray-200 text-gray-700 rounded-full font-bold hover:bg-gray-300 transition-all uppercase tracking-wide"
            >
              <ChevronLeft className="w-5 h-5" />
              Précédent
            </button>
          )}
          
          <button
            onClick={nextQuestion}
            disabled={!answers[currentQid]}
            className={`flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold transition-all uppercase tracking-wide ${
              answers[currentQid]
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-xl hover:shadow-purple-500/50 hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {currentIndex === questionPath.length - 1 ? 'Voir mes résultats' : 'Suivant'}
            {currentIndex < questionPath.length - 1 && <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DryJanuaryQuiz;