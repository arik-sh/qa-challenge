'use client';

import { useWizardState } from './Wizard';
import { Calendar } from 'lucide-react';

export function Step2Parameters() {
  const { state, setState } = useWizardState();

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
        <Calendar size={400} color="#999999" strokeWidth={1} />
      </div>
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{ marginBottom: '30px', fontSize: '24px', textAlign: 'center' }}>
          Trip Parameters
        </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '10px', fontSize: '16px' }}>
            Trip Duration: {state.duration} days
          </label>
          <input
            type="range"
            min="1"
            max="30"
            value={state.duration}
            onChange={(e) =>
              setState((prev) => ({ ...prev, duration: parseInt(e.target.value) }))
            }
            style={{ width: '100%' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666666', marginTop: '5px' }}>
            <span>1 day</span>
            <span>30 days</span>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '10px', fontSize: '16px' }}>
            Budget: ${state.budget.toLocaleString()}
          </label>
          <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={state.budget}
            onChange={(e) =>
              setState((prev) => ({ ...prev, budget: parseInt(e.target.value) }))
            }
            style={{ width: '100%' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666666', marginTop: '5px' }}>
            <span>$100</span>
            <span>$10,000</span>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '10px', fontSize: '16px' }}>
            People Traveling: {state.people}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={state.people}
            onChange={(e) =>
              setState((prev) => ({ ...prev, people: parseInt(e.target.value) }))
            }
            style={{ width: '100%' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#666666', marginTop: '5px' }}>
            <span>1 person</span>
            <span>10 people</span>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

