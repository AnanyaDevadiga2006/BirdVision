import React, { useState } from 'react';
import { CameraOff, Loader2 } from 'lucide-react';
import { normalizeSpecies } from '../utils/speciesUtils';

const BirdImage = ({ birdName, className = '', alt = 'Bird Image', priority = false }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [prevBirdName, setPrevBirdName] = useState(birdName);

  if (birdName !== prevBirdName) {
    setPrevBirdName(birdName);
    setLoading(true);
    setError(false);
  }

  // Construct the static image URL using the EXACT normalized folder name
  const normalized = birdName ? normalizeSpecies(birdName) : null;
  const imageUrl = normalized ? `http://localhost:8000/static/images/${encodeURIComponent(normalized)}/representative.jpg` : null;

  return (
    <div className={`relative overflow-hidden bg-slate-100 flex items-center justify-center rounded-xl ${className}`}>
      {loading && !error && imageUrl && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-slate-400 animate-spin" />
        </div>
      )}
      
      {(!imageUrl || error) ? (
        <div className="flex flex-col items-center justify-center text-slate-400 p-4 w-full h-full min-h-[200px]">
          <CameraOff className="w-12 h-12 mb-2 opacity-50" />
          <span className="text-sm font-medium">Bird image unavailable</span>
        </div>
      ) : (
        <img
          src={imageUrl}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
          className={`w-full h-full object-cover transition-all duration-300 ${
            loading ? 'opacity-0 scale-95' : 'opacity-100 scale-100 hover:scale-[1.03]'
          }`}
        />
      )}
    </div>
  );
};

export default BirdImage;
