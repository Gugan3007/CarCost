import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCarCostStore } from '../../store/useCarCostStore';
import { Button } from '../ui/Button';

export default function OnboardingModal() {
  const { onboardingDismissed, dismissOnboarding } = useCarCostStore();
  const [step, setStep] = useState(1);

  if (onboardingDismissed) return null;

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
    else dismissOnboarding();
  };

  const variants = {
    initial: { x: 50, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[var(--color-surface-elevated)] border border-[var(--color-border)] shadow-2xl rounded-2xl w-full max-w-lg overflow-hidden flex flex-col relative"
      >
        <button 
          onClick={dismissOnboarding}
          className="absolute top-4 right-4 text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors z-10"
        >
          ✕
        </button>

        <div className="p-8 pb-4 relative min-h-[300px] flex flex-col">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" variants={variants} initial="initial" animate="animate" exit="exit" className="flex-1">
                <div className="text-4xl mb-4">🚗</div>
                <h2 className="text-2xl font-bold mb-2">Welcome to CarCost</h2>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  Discover the true long-term cost of owning a vehicle. We look beyond the sticker price to calculate depreciation, fuel, insurance, and maintenance.
                </p>
                <div className="bg-[var(--color-surface-tertiary)] p-4 rounded-xl text-sm text-[var(--color-text-secondary)]">
                  Step 1: Choose a vehicle to analyze.
                </div>
              </motion.div>
            )}
            
            {step === 2 && (
              <motion.div key="step2" variants={variants} initial="initial" animate="animate" exit="exit" className="flex-1">
                <div className="text-4xl mb-4">🛣️</div>
                <h2 className="text-2xl font-bold mb-2">Tailor to Your Driving</h2>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  Where and how much you drive heavily impacts your total cost. Tell us about your commute and we'll adjust fuel and wear-and-tear models.
                </p>
                <div className="bg-[var(--color-surface-tertiary)] p-4 rounded-xl text-sm text-[var(--color-text-secondary)]">
                  Step 2: Set your annual mileage and commute profile.
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" variants={variants} initial="initial" animate="animate" exit="exit" className="flex-1">
                <div className="text-4xl mb-4">📊</div>
                <h2 className="text-2xl font-bold mb-2">See Your True Cost</h2>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  Compare multiple vehicles side-by-side to make the best financial decision. Avoid unexpected expense spikes.
                </p>
                <div className="bg-[var(--color-surface-tertiary)] p-4 rounded-xl text-sm text-[var(--color-text-secondary)]">
                  Step 3: Analyze the data and compare.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="p-6 pt-0 flex flex-col gap-4">
          <div className="flex justify-center gap-2 mb-2">
            {[1, 2, 3].map(i => (
              <div 
                key={i} 
                className={`h-2 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-[var(--color-accent)]' : 'w-2 bg-[var(--color-border)]'}`}
              />
            ))}
          </div>
          
          <div className="flex gap-3">
            <Button 
              variant="ghost" 
              className="flex-1"
              onClick={dismissOnboarding}
            >
              Skip
            </Button>
            <Button 
              variant="primary" 
              className="flex-1"
              onClick={nextStep}
            >
              {step === 3 ? 'Get Started' : 'Next'}
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
