import React, { useRef } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

interface UploadAreaProps {
  onFileSelect: (file: File) => void;
  currentFile: File | null;
}

const UploadArea: React.FC<UploadAreaProps> = ({ onFileSelect, currentFile }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDivClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />
      
      {!currentFile ? (
        <div 
          onClick={handleDivClick}
          className="border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200 group"
        >
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800 mb-1">Upload your selfie</h3>
          <p className="text-slate-500 text-sm max-w-xs mx-auto">
            Click to browse. JPG or PNG formats recommended.
          </p>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white">
          <div className="absolute top-3 right-3 z-10">
            <button 
              onClick={handleDivClick}
              className="bg-white/90 backdrop-blur-sm text-xs font-medium px-3 py-1.5 rounded-full text-slate-700 shadow hover:bg-white transition-colors border border-slate-200"
            >
              Change Photo
            </button>
          </div>
          <div className="h-64 w-full bg-slate-100 flex items-center justify-center overflow-hidden">
            <img 
              src={URL.createObjectURL(currentFile)} 
              alt="Preview" 
              className="h-full w-full object-contain"
            />
          </div>
          <div className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-600 truncate">{currentFile.name}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadArea;
