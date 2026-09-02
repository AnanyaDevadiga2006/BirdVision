import React, { useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';

export default function UploadArea({ onFileSelect }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    setIsHovered(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onFileSelect(file);
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 flex flex-col items-center justify-center text-center">
      <div 
        className={`w-full max-w-2xl p-12 border-2 border-dashed rounded-xl transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-1 ${isDragging ? 'border-brand-green bg-brand-light-green scale-[1.02]' : 'border-gray-200 bg-gray-50 hover:bg-brand-light-green/40 hover:border-brand-green/50'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click() }}
        tabIndex={0}
        role="button"
        aria-label="Upload an image"
      >
        <div className="flex justify-center mb-4">
          <div className={`p-4 rounded-full shadow-sm transition-all duration-400 ${isDragging || isHovered ? 'bg-brand-green scale-[1.15] shadow-md' : 'bg-white scale-100'}`}>
            <UploadCloud size={32} className={`transition-colors duration-400 ${isDragging || isHovered ? 'text-white' : 'text-brand-green'}`} />
          </div>
        </div>
        <h3 className="text-xl font-bold text-brand-dark-text mb-2 transition-colors duration-300">{isDragging ? 'Drop your image here' : 'Upload a bird image'}</h3>
        <p className="text-brand-subtext mb-6 transition-colors duration-300">{isDragging ? 'Release to upload' : 'Drag & drop your image here or'}</p>
        
        <button 
          tabIndex={-1}
          className="px-6 py-2.5 bg-brand-green text-white font-semibold rounded-xl shadow-sm hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-300 pointer-events-none"
        >
          Choose Image
        </button>
        
        <p className="mt-6 text-xs text-brand-subtext">Supported formats: JPG, JPEG, PNG</p>
        
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/jpeg, image/png, image/jpg"
          className="hidden"
          title="Choose an image to upload"
        />
      </div>
    </div>
  );
}
