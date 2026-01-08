'use client';

import { useState, useRef, useEffect } from 'react';
import { useWizardState } from './Wizard';
import { COUNTRIES } from '@/utils/countries';
import { Globe } from 'lucide-react';

const ITEMS_PER_PAGE = 10;

export function Step1Countries() {
  const { state, setState } = useWizardState();
  const [isOpen, setIsOpen] = useState(false);
  const [displayedCount, setDisplayedCount] = useState(ITEMS_PER_PAGE);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const displayedCountries = COUNTRIES.slice(0, displayedCount);

  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
    
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      setDisplayedCount((prev) => Math.min(prev + ITEMS_PER_PAGE, COUNTRIES.length));
    }
  };

  const toggleCountry = (country: string) => {
    setState((prev) => ({
      ...prev,
      selectedCountries: prev.selectedCountries.includes(country)
        ? prev.selectedCountries.filter((c) => c !== country)
        : [...prev.selectedCountries, country],
    }));
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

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
        <Globe size={400} color="#999999" strokeWidth={1} />
      </div>
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h2 style={{ marginBottom: '20px', fontSize: '24px', textAlign: 'center' }}>
          Select Countries
        </h2>
        
        <div ref={dropdownRef} style={{ position: 'relative', width: '100%' }}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #cccccc',
            borderRadius: '4px',
            backgroundColor: '#ffffff',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          {state.selectedCountries.length > 0
            ? `${state.selectedCountries.length} selected`
            : 'Select countries...'}
        </button>

        {isOpen && (
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              marginTop: '4px',
              maxHeight: '300px',
              overflowY: 'auto',
              border: '1px solid #cccccc',
              borderRadius: '4px',
              backgroundColor: '#ffffff',
              zIndex: 1000,
            }}
          >
            {displayedCountries.map((country) => (
              <div
                key={country}
                onClick={() => toggleCountry(country)}
                style={{
                  padding: '10px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  borderBottom: '1px solid #f0f0f0',
                }}
              >
                <input
                  type="checkbox"
                  checked={state.selectedCountries.includes(country)}
                  onChange={() => {}}
                  style={{ cursor: 'pointer' }}
                />
                <span>{country}</span>
              </div>
            ))}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

