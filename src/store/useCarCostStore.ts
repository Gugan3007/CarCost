import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { VehicleConfig, Vehicle, Region, CommuteProfile, Condition, FinancingConfig } from '../data/types';

interface CarCostState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  
  onboardingDismissed: boolean;
  dismissOnboarding: () => void;

  primaryConfig: VehicleConfig;
  comparisonSlots: VehicleConfig[];
  savedHistory: VehicleConfig[];

  // Actions for Primary Config
  setVehicle: (vehicle: Vehicle | null) => void;
  setYear: (year: number) => void;
  setIsNew: (isNew: boolean) => void;
  setCurrentMileage: (mileage: number) => void;
  setCurrentAge: (age: number) => void;
  setCondition: (condition: Condition) => void;
  setAnnualMileage: (mileage: number) => void;
  setCommuteProfile: (profile: CommuteProfile) => void;
  setRegion: (region: Region | null) => void;
  setFinancing: (financing: Partial<FinancingConfig>) => void;
  setHorizon: (horizon: 3 | 5 | 10) => void;

  // Actions for Comparisons
  addComparison: (config: VehicleConfig) => void;
  updateComparison: (index: number, config: Partial<VehicleConfig>) => void;
  removeComparison: (index: number) => void;
  clearComparisons: () => void;

  // Actions for History
  saveToHistory: () => void;
  loadFromHistory: (config: VehicleConfig) => void;
  removeFromHistory: (index: number) => void;
}

const defaultConfig: VehicleConfig = {
  vehicle: null,
  selectedYear: new Date().getFullYear(),
  isNew: true,
  currentMileage: 0,
  currentAge: 0,
  condition: 'good',
  annualMileage: 12000,
  commuteProfile: 'mixed',
  region: null,
  financing: {
    isFinanced: false,
    downPaymentPercent: 20,
    apr: 6.5,
    termMonths: 60
  },
  horizon: 5
};

export const useCarCostStore = create<CarCostState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      
      onboardingDismissed: false,
      dismissOnboarding: () => set({ onboardingDismissed: true }),

      primaryConfig: defaultConfig,
      comparisonSlots: [],
      savedHistory: [],

      setVehicle: (vehicle) => set((state) => ({ 
        primaryConfig: { 
          ...state.primaryConfig, 
          vehicle, 
          selectedYear: vehicle ? vehicle.years[vehicle.years.length - 1] : new Date().getFullYear() 
        } 
      })),
      setYear: (selectedYear) => set((state) => ({ primaryConfig: { ...state.primaryConfig, selectedYear } })),
      setIsNew: (isNew) => set((state) => ({ primaryConfig: { ...state.primaryConfig, isNew } })),
      setCurrentMileage: (currentMileage) => set((state) => ({ primaryConfig: { ...state.primaryConfig, currentMileage } })),
      setCurrentAge: (currentAge) => set((state) => ({ primaryConfig: { ...state.primaryConfig, currentAge } })),
      setCondition: (condition) => set((state) => ({ primaryConfig: { ...state.primaryConfig, condition } })),
      setAnnualMileage: (annualMileage) => set((state) => ({ primaryConfig: { ...state.primaryConfig, annualMileage } })),
      setCommuteProfile: (commuteProfile) => set((state) => ({ primaryConfig: { ...state.primaryConfig, commuteProfile } })),
      setRegion: (region) => set((state) => ({ primaryConfig: { ...state.primaryConfig, region } })),
      setFinancing: (financing) => set((state) => ({ 
        primaryConfig: { 
          ...state.primaryConfig, 
          financing: { ...state.primaryConfig.financing, ...financing } 
        } 
      })),
      setHorizon: (horizon) => set((state) => ({ primaryConfig: { ...state.primaryConfig, horizon } })),

      addComparison: (config) => set((state) => {
        if (state.comparisonSlots.length >= 3) return state;
        return { comparisonSlots: [...state.comparisonSlots, config] };
      }),
      updateComparison: (index, config) => set((state) => {
        const newSlots = [...state.comparisonSlots];
        newSlots[index] = { ...newSlots[index], ...config };
        return { comparisonSlots: newSlots };
      }),
      removeComparison: (index) => set((state) => ({
        comparisonSlots: state.comparisonSlots.filter((_, i) => i !== index)
      })),
      clearComparisons: () => set({ comparisonSlots: [] }),

      saveToHistory: () => set((state) => {
        if (!state.primaryConfig.vehicle) return state;
        const newHistory = [state.primaryConfig, ...state.savedHistory].slice(0, 5);
        return { savedHistory: newHistory };
      }),
      loadFromHistory: (config) => set({ primaryConfig: config }),
      removeFromHistory: (index) => set((state) => ({
        savedHistory: state.savedHistory.filter((_, i) => i !== index)
      }))
    }),
    {
      name: 'carcost-storage',
      partialize: (state) => ({ 
        theme: state.theme, 
        savedHistory: state.savedHistory,
        onboardingDismissed: state.onboardingDismissed
      }),
    }
  )
);
