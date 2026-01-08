'use client';

import { useEffect, useRef } from 'react';
import { WizardPage } from '@/components/WizardPage';

export default function WizardRoute() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!iframeRef.current) return;

    const iframe = iframeRef.current;
    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    
    if (!doc) return;

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { width: 100vw; height: 100vh; overflow: hidden; }
          </style>
        </head>
        <body></body>
      </html>
    `);
    doc.close();

    const container = doc.body;
    const root = document.createElement('div');
    root.style.width = '100%';
    root.style.height = '100%';
    container.appendChild(root);

    import('react-dom/client').then(({ createRoot }) => {
      const reactRoot = createRoot(root);
      reactRoot.render(<WizardPage />);
    });
  }, []);

  return (
    <iframe
      ref={iframeRef}
      style={{
        width: '100vw',
        height: '100vh',
        border: 'none',
        margin: 0,
        padding: 0,
      }}
    />
  );
}

