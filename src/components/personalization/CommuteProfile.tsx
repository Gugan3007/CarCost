import { motion } from 'framer-motion';
import { useCarCostStore } from '../../store/useCarCostStore';
import type { CommuteProfile } from '../../data/types';

interface ProfileOption {
  id: CommuteProfile;
  icon: string;
  label: string;
  description: string;
}

const PROFILES: ProfileOption[] = [
  {
    id: 'city',
    icon: '🏙️',
    label: 'City Commuter',
    description: 'Stop-and-go traffic, short trips under 15 mi',
  },
  {
    id: 'highway',
    icon: '🛣️',
    label: 'Highway Cruiser',
    description: 'Long commutes, mostly highway miles',
  },
  {
    id: 'mixed',
    icon: '🔄',
    label: 'Mixed Driving',
    description: 'Balanced city and highway driving',
  },
  {
    id: 'weekend',
    icon: '📅',
    label: 'Weekend Only',
    description: 'Occasional errands and weekend trips',
  },
];

export default function CommuteProfileSelector() {
  const { primaryConfig, setCommuteProfile } = useCarCostStore();

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">
        Driving Profile
      </h3>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {PROFILES.map((profile) => {
          const isSelected = primaryConfig.commuteProfile === profile.id;
          return (
            <motion.button
              key={profile.id}
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCommuteProfile(profile.id)}
              className={`
                relative flex flex-col items-center gap-2 rounded-xl border p-4
                text-center transition-colors duration-200 cursor-pointer
                ${
                  isSelected
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-text-primary)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-tertiary)] hover:bg-[var(--color-surface-tertiary)]'
                }
              `}
            >
              {isSelected && (
                <motion.div
                  layoutId="commute-profile-indicator"
                  className="absolute inset-0 rounded-xl border-2 border-[var(--color-accent)]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="text-2xl" role="img" aria-hidden="true">
                {profile.icon}
              </span>
              <span className="text-sm font-semibold z-10">{profile.label}</span>
              <span className="text-xs text-[var(--color-text-tertiary)] leading-tight z-10">
                {profile.description}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
