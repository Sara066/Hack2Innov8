// import React from 'react';
// import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

// export default function MapView({ doctors = [], genderFilter = 'all' }) {
//   // Center coordinates for Pune
//   const center = { lat: 18.5204, lng: 73.8567 };

//   // Filter the list based on UI selection
//   const filteredDoctors = doctors.filter(doc => 
//     genderFilter === 'all' || doc.gender.toLowerCase() === genderFilter.toLowerCase()
//   );

//   return (
//     <div className="h-full w-full">
//       <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''}>
//         <Map
//           defaultCenter={center}
//           defaultZoom={13}
//           mapId="PUNE_MAP_ID"
//           className="h-full w-full"
//           gestureHandling={'greedy'}
//           disableDefaultUI={false}
//         >
//           {filteredDoctors.map((doc) => (
//             <AdvancedMarker 
//               key={doc.id} 
//               // FIXED: Correctly mapping Firestore fields
//               position={{ lat: doc.lat, lng: doc.lng }} 
//               title={doc.name}
//             >
//               <Pin 
//                 background={doc.gender.toLowerCase() === 'male' ? '#3b82f6' : '#ec4899'} 
//                 glyphColor={'#fff'} 
//                 borderColor={'#000'} 
//               />
//             </AdvancedMarker>
//           ))}
//         </Map>
//       </APIProvider>
//     </div>
//   );
// }

// import React, { useEffect, useState, useCallback } from 'react';
// import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from '@react-google-maps/api';

// export default function MapView({ doctors }) {
//   // 1. Correctly pass the VITE key to the loader
//   const { isLoaded, loadError } = useJsApiLoader({
//     id: 'google-map-script',
//     googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY // Must match your .env key name
//   });

//   const [map, setMap] = useState(null);
//   const [selectedDoctor, setSelectedDoctor] = useState(null);

//   // 2. Prevent the "google is not defined" crash
//   const onLoad = useCallback((mapInstance) => {
//     setMap(mapInstance);
//   }, []);

//   useEffect(() => {
//     if (map && doctors.length > 0) {
//       const bounds = new window.google.maps.LatLngBounds();
//       doctors.forEach(doc => {
//         if (doc.lat && doc.lng) {
//           bounds.extend({ lat: Number(doc.lat), lng: Number(doc.lng) });
//         }
//       });
//       map.fitBounds(bounds);
//     }
//   }, [doctors, map]);

//   // 3. Handle loading and error states BEFORE rendering the Map
//   if (loadError) return <div className="p-4 text-red-500">Map Error: Check your API Key in .env</div>;
//   if (!isLoaded) return <div className="p-4 text-slate-500 italic">Connecting to Google Maps...</div>;

//   return (
//     <GoogleMap
//       mapContainerStyle={{ width: '100%', height: '100%' }}
//       center={{ lat: 18.5204, lng: 73.8567 }} // Pune
//       zoom={12}
//       onLoad={onLoad}
//     >
//       {doctors.map((doc) => (
//         <Marker
//           key={doc.id}
//           position={{ lat: Number(doc.lat), lng: Number(doc.lng) }}
//           onClick={() => setSelectedDoctor(doc)}
//         />
//       ))}

//       {selectedDoctor && (
//         <InfoWindow
//           position={{ lat: Number(selectedDoctor.lat), lng: Number(selectedDoctor.lng) }}
//           onCloseClick={() => setSelectedDoctor(null)}
//         >
//           <div className="p-1 text-xs font-sans">
//             <p className="font-bold">{selectedDoctor.name}</p>
//             <p>{selectedDoctor.specialty}</p>
//           </div>
//         </InfoWindow>
//       )}
//     </GoogleMap>
//   );
// }

import React, { useEffect, useState, useCallback } from 'react';
import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from '@react-google-maps/api';

// 1. Helper for gender-based markers
const getMarkerIcon = (gender) => {
  const base = "https://maps.google.com/mapfiles/ms/icons/";
  const g = gender?.toLowerCase();
  
  if (g === 'male') return `${base}blue-dot.png`;
  if (g === 'female') return `${base}pink-dot.png`;
  
  return `${base}red-dot.png`; // Fallback for unspecified
};

export default function MapView({ doctors }) {
  // 2. Load the Google Maps Script securely using your .env key
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  });

  const [map, setMap] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const onLoad = useCallback((mapInstance) => {
    setMap(mapInstance);
  }, []);

  // 3. FEATURE: Auto-Zoom/Fly-To Logic
  useEffect(() => {
    if (map && doctors.length > 0) {
      const bounds = new window.google.maps.LatLngBounds();
      let validPoints = 0;

      doctors.forEach(doc => {
        if (doc.lat && doc.lng) {
          bounds.extend({ lat: Number(doc.lat), lng: Number(doc.lng) });
          validPoints++;
        }
      });

      if (validPoints > 0) {
        map.fitBounds(bounds);
        // If only one doctor is found, don't zoom in too far (15 is a good street level)
        if (validPoints === 1) {
          setTimeout(() => map.setZoom(14), 100);
        }
      }
    }
  }, [doctors, map]);

  // 4. Error and Loading Guards
  if (loadError) return <div className="h-full flex items-center justify-center text-red-500">Error loading maps. Check .env key.</div>;
  if (!isLoaded) return <div className="h-full flex items-center justify-center text-slate-400 italic">Initializing Map...</div>;

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden shadow-inner border border-slate-200">
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '100%' }}
        center={{ lat: 18.5204, lng: 73.8567 }} // Default to Pune
        zoom={12}
        onLoad={onLoad}
        options={{
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
        }}
      >
        {doctors.map((doc) => (
          <Marker
            key={doc.id}
            position={{ lat: Number(doc.lat), lng: Number(doc.lng) }}
            icon={getMarkerIcon(doc.gender)}
            onClick={() => setSelectedDoctor(doc)}
            animation={window.google.maps.Animation.DROP}
          />
        ))}

        {selectedDoctor && (
          <InfoWindow
            position={{ lat: Number(selectedDoctor.lat), lng: Number(selectedDoctor.lng) }}
            onCloseClick={() => setSelectedDoctor(null)}
          >
            <div className="p-2 min-w-[120px] font-sans">
              <h4 className="font-bold text-slate-800 text-sm">{selectedDoctor.name}</h4>
              <p className="text-blue-600 text-xs font-semibold uppercase">{selectedDoctor.specialty}</p>
              <div className="mt-2 pt-2 border-t border-slate-100 flex justify-between items-center">
                <span className="text-[10px] text-slate-500 capitalize">{selectedDoctor.gender}</span>
             {/*  <button className="bg-blue-600 text-white px-2 py-1 rounded text-[10px] font-bold">
                  Book
                </button>*/}
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}