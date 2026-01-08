import { useEffect, useRef } from 'react';

export function useShadowDOM(styles?: string) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shadowRootRef = useRef<ShadowRoot | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (!shadowRootRef.current) {
      shadowRootRef.current = containerRef.current.attachShadow({ mode: 'open' });
    }

    const shadowRoot = shadowRootRef.current;

    if (styles) {
      const styleElement = document.createElement('style');
      styleElement.textContent = styles;
      shadowRoot.appendChild(styleElement);
    }

    return () => {
      if (shadowRoot && shadowRoot.firstChild) {
        while (shadowRoot.firstChild) {
          shadowRoot.removeChild(shadowRoot.firstChild);
        }
      }
    };
  }, [styles]);

  return { containerRef, shadowRootRef };
}

export function createShadowHost(styles?: string): HTMLDivElement {
  const host = document.createElement('div');
  const shadowRoot = host.attachShadow({ mode: 'open' });
  
  if (styles) {
    const styleElement = document.createElement('style');
    styleElement.textContent = styles;
    shadowRoot.appendChild(styleElement);
  }
  
  return host;
}

