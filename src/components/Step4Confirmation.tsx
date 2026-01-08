'use client';

import { useWizardState } from './Wizard';
import { CheckCircle } from 'lucide-react';

export function Step4Confirmation() {
  const { state, onFinish } = useWizardState();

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
        <CheckCircle size={400} color="#999999" strokeWidth={1} />
      </div>
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{ marginBottom: '30px', fontSize: '24px', textAlign: 'center' }}>
          Confirmation
        </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <h3 style={{ fontSize: '18px', marginBottom: '10px', fontWeight: 'bold' }}>
            Selected Countries:
          </h3>
          <div style={{ padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
            {state.selectedCountries.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {state.selectedCountries.map((country) => (
                  <span
                    key={country}
                    style={{
                      padding: '4px 8px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #cccccc',
                      borderRadius: '4px',
                      fontSize: '14px',
                    }}
                  >
                    {country}
                  </span>
                ))}
              </div>
            ) : (
              <span style={{ color: '#666666' }}>No countries selected</span>
            )}
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '18px', marginBottom: '10px', fontWeight: 'bold' }}>
            Trip Details:
          </h3>
          <div style={{ padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div>Duration: {state.duration} days</div>
              <div>Budget: ${state.budget.toLocaleString()}</div>
              <div>People: {state.people}</div>
            </div>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '18px', marginBottom: '10px', fontWeight: 'bold' }}>
            Selected Activities:
          </h3>
          <div style={{ padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
            {state.selectedActivities.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {state.selectedActivities.map((activity) => (
                  <span
                    key={activity}
                    style={{
                      padding: '4px 8px',
                      backgroundColor: '#ffffff',
                      border: '1px solid #cccccc',
                      borderRadius: '4px',
                      fontSize: '14px',
                      textTransform: 'capitalize',
                    }}
                  >
                    {activity}
                  </span>
                ))}
              </div>
            ) : (
              <span style={{ color: '#666666' }}>No activities selected</span>
            )}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

