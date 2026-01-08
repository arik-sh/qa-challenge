'use client';

import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BinaryBackground } from './BinaryBackground';
import { LockInput } from './LockInput';

const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background-color: #000000;
    color: #ffffff;
    font-family: system-ui, -apple-system, sans-serif;
  }
  
  .login-container {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 1;
  }
  
  .login-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    z-index: 2;
  }
  
  .title {
    font-size: 24px;
    color: #ffffff;
    text-align: center;
  }
`;

export function LoginPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shadowRootRef = useRef<ShadowRoot | null>(null);
  const [randomNumber, setRandomNumber] = useState('');

  useEffect(() => {
    setRandomNumber(Math.floor(Math.random() * 1000000).toString().padStart(6, '0'));
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    if (!shadowRootRef.current) {
      shadowRootRef.current = containerRef.current.attachShadow({ mode: 'open' });
    }

    const shadowRoot = shadowRootRef.current;

    // Clear existing content
    while (shadowRoot.firstChild) {
      shadowRoot.removeChild(shadowRoot.firstChild);
    }

    const styleElement = document.createElement('style');
    styleElement.textContent = styles;
    shadowRoot.appendChild(styleElement);

    const body = document.createElement('div');
    body.className = 'login-container';
    shadowRoot.appendChild(body);

    const binaryContainer = document.createElement('div');
    binaryContainer.style.position = 'absolute';
    binaryContainer.style.top = '0';
    binaryContainer.style.left = '0';
    binaryContainer.style.width = '100%';
    binaryContainer.style.height = '100%';
    binaryContainer.style.zIndex = '0';
    body.appendChild(binaryContainer);

    const content = document.createElement('div');
    content.className = 'login-content';
    content.style.position = 'relative';
    content.style.zIndex = '10';
    body.appendChild(content);

    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = 'Enter the access code to start planning your trip';
    title.style.color = '#ffffff';
    title.style.fontSize = '24px';
    title.style.textAlign = 'center';
    title.style.marginBottom = '20px';
    content.appendChild(title);

    const lockContainer = document.createElement('div');
    content.appendChild(lockContainer);

    const root = createRoot(binaryContainer);
    root.render(<BinaryBackground />);

    const lockRoot = createRoot(lockContainer);
    lockRoot.render(
      <LockInput
        onCodeSubmit={() => {
          if (window.parent && window.parent !== window) {
            window.parent.location.href = '/wizard';
          } else {
            window.location.href = '/wizard';
          }
        }}
        randomNumber={randomNumber}
      />
    );

    return () => {
      root.unmount();
      lockRoot.unmount();
    };
  }, [randomNumber]);

  return <div ref={containerRef} style={{ width: '100vw', height: '100vh' }} />;
}

