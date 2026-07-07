import { useEffect } from 'react';
import { useCarCostStore } from './store/useCarCostStore';
import { useTCO } from './hooks/useTCO';
import { Header } from './components/layout/Header';
import ControlPanel from './components/layout/ControlPanel';
import MobileNav from './components/layout/MobileNav';
import HeroMetrics from './components/dashboard/HeroMetrics';
import { DataCanvas } from './components/dashboard/DataCanvas';
import SpikeRadar from './components/dashboard/SpikeRadar';
import ComparisonMatrix from './components/comparison/ComparisonMatrix';
import CommuteProfile from './components/personalization/CommuteProfile';
import FinancingPanel from './components/personalization/FinancingPanel';
import SaveHistory from './components/features/SaveHistory';
import BreakevenInsight from './components/features/BreakevenInsight';
import OnboardingModal from './components/features/OnboardingModal';

export default function App() {
  const theme = useCarCostStore(state => state.theme);
  const primaryConfig = useCarCostStore(state => state.primaryConfig);
  const { primaryResult, isReady } = useTCO();

  // Apply dark mode class to html element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] transition-colors duration-300">
      <OnboardingModal />
      <Header />
      <MobileNav />
      
      <main className="pb-24">
        {/* Sticky Control Panel (desktop) */}
        <div className="hidden md:block">
          <ControlPanel />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8 mt-4 md:mt-0">
          
          <SaveHistory />
          
          {primaryConfig.vehicle && (
            <div className="flex flex-col gap-6">
              <BreakevenInsight />
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <CommuteProfile />
                </div>
                <div className="lg:col-span-1">
                  <FinancingPanel />
                </div>
              </div>
            </div>
          )}

          {isReady && primaryResult ? (
            <div className="flex flex-col gap-8 animate-fade-in">
              <HeroMetrics />
              <DataCanvas data={primaryResult.yearlyBreakdowns} isReady={isReady} />
              <SpikeRadar spikes={primaryResult.spikes} horizon={primaryConfig.horizon} />
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 border-2 border-dashed border-[var(--color-border)] rounded-2xl">
              <p className="text-[var(--color-text-tertiary)] font-medium">Select a vehicle and region to see your true cost of ownership.</p>
            </div>
          )}

          <div className="mt-12 pt-12 border-t border-[var(--color-border-subtle)]">
            <ComparisonMatrix />
          </div>
          
        </div>
      </main>
    </div>
  );
}
