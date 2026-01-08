'use client';

import { useState, useRef, useEffect } from 'react';
import { Lock, ChevronRight } from 'lucide-react';

interface LockInputProps {
  onCodeSubmit: (code: string) => void;
  randomNumber: string;
}

export function LockInput({ onCodeSubmit, randomNumber }: LockInputProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [code, setCode] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isHovered && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isHovered]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === randomNumber) {
      onCodeSubmit(code);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
      <div
        onMouseEnter={() => setIsHovered(true)}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Lock size={48} color="#ffffff" />
      </div>
      
      {isHovered && (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
          <input
            ref={inputRef}
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter code"
            style={{
              padding: '10px 15px',
              fontSize: '16px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '4px',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            style={{
              padding: '10px 15px',
              fontSize: '16px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              outline: 'none',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            }}
          >
            <ChevronRight size={20} />
          </button>
        </form>
      )}
      
      <div style={{ color: '#ffffff', fontSize: '18px', fontFamily: 'monospace' }}>
        {randomNumber}
      </div>
    </div>
  );
}

