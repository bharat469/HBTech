'use client';

import dynamic from 'next/dynamic';

// Dynamically import the map component with SSR disabled
// This prevents "window is not defined" errors during server-side rendering in Next.js
const Map = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => (
    <div 
      style={{ 
        height: '500px', 
        width: '100%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        backgroundColor: '#121826', 
        borderRadius: '0.75rem',
        color: '#0099ff',
        fontFamily: 'system-ui, sans-serif'
      }}
    >
      Loading map tiles...
    </div>
  )
});

export default Map;
