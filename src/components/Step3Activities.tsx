'use client';

import { useState } from 'react';
import { useWizardState } from './Wizard';
import {
  Landmark,
  UtensilsCrossed,
  Building2,
  Mountain,
  Music,
  Plane,
  Dumbbell,
  Theater,
  Star,
} from 'lucide-react';

const activities = [
  { label: 'landmarks', icon: Landmark },
  { label: 'restaurants', icon: UtensilsCrossed },
  { label: 'museums', icon: Building2 },
  { label: 'trails', icon: Mountain },
  { label: 'clubs', icon: Music },
  { label: 'excursions', icon: Plane },
  { label: 'sports', icon: Dumbbell },
  { label: 'shows', icon: Theater },
];

export function Step3Activities() {
  const { state, setState } = useWizardState();
  const [hoveredActivity, setHoveredActivity] = useState<string | null>(null);

  const toggleActivity = (activity: string) => {
    setState((prev) => ({
      ...prev,
      selectedActivities: prev.selectedActivities.includes(activity)
        ? prev.selectedActivities.filter((a) => a !== activity)
        : [...prev.selectedActivities, activity],
    }));
  };

  return (
    <div style={{ width: '100%', maxWidth: '600px', position: 'relative', minHeight: '400px' }}>
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '400px',
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 0.15,
        }}
      >
        <Star size={400} color="#999999" strokeWidth={1} />
      </div>
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{ marginBottom: '30px', fontSize: '24px', textAlign: 'center' }}>
          Select Activities
        </h2>
      
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          alignItems: 'center',
        }}
      >
        {activities.map((activity) => {
          const Icon = activity.icon;
          const isSelected = state.selectedActivities.includes(activity.label);
          const isHovered = hoveredActivity === activity.label;

          return (
            <div
              key={activity.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                width: '100%',
                position: 'relative',
              }}
              onMouseEnter={() => setHoveredActivity(activity.label)}
              onMouseLeave={() => setHoveredActivity(null)}
            >
              <span
                style={{
                  fontSize: '18px',
                  textTransform: 'capitalize',
                  flex: 1,
                  textAlign: 'left',
                }}
              >
                {activity.label}
              </span>
              
              {(isHovered || isSelected) && (
                <button
                  onClick={() => toggleActivity(activity.label)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '8px',
                    border: isSelected ? '2px solid #000000' : '1px solid #cccccc',
                    borderRadius: '4px',
                    backgroundColor: isSelected ? '#000000' : '#ffffff',
                    color: isSelected ? '#ffffff' : '#000000',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  <Icon size={20} />
                </button>
              )}
            </div>
          );
        })}
      </div>
      </div>
    </div>
  );
}

