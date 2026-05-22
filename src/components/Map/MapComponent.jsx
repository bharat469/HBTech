'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in Next.js/Leaflet
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapComponent = ({ markers = [] }) => {
  // Coco County Greater Noida West coordinates
  const hqCenter = [28.5835, 77.4479];

  return (
    <div style={{ height: '500px', width: '100%', position: 'relative', borderRadius: '0.75rem', overflow: 'hidden', border: '1px solid #1f293b' }}>
      <MapContainer 
        center={hqCenter} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <ZoomControl position="bottomright" />

        <Marker position={hqCenter}>
          <Popup>
            <div style={{ textAlign: 'center' }}>
              <strong style={{ color: '#000', fontSize: '1.1rem' }}>H&B Tech</strong>
              <br />
              <span style={{ color: '#666' }}>India Headquarters<br/>Coco County, Greater Noida West</span>
            </div>
          </Popup>
        </Marker>
        
        {markers.map((marker, idx) => (
          <Marker key={idx} position={marker.position}>
            <Popup>{marker.label}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
