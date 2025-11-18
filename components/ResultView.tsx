import React from 'react';
import { Download, RefreshCcw } from 'lucide-react';

interface ResultViewProps {
  originalImage: File;
  resultImageUrl: string;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ originalImage, resultImageUrl, onReset }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Original */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Original</h3>
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 h-80 md:h-96 flex items-center justify-center">
             <img 
              src={URL.createObjectURL(originalImage)} 
              alt="Original" 
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Result */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider flex items-center gap-2">
            Generated Headshot
            <span className="bg-indigo-100 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full">Gemini 2.5</span>
          </h3>
          <div className="rounded-2xl overflow-hidden border-2 border-indigo-500 shadow-lg shadow-indigo-100 bg-slate-900 h-80 md:h-96 flex items-center justify-center relative group">
             <img 
              src={resultImageUrl} 
              alt="Generated Headshot" 
              className="w-full h-full object-contain"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
               <a 
                 href={resultImageUrl} 
                 download="pro-headshot-gemini.png"
                 className="bg-white text-slate-900 px-4 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-indigo-50 transition-colors"
               >
                 <Download className="w-4 h-4" />
                 Download
               </a>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-6">
        <button
          onClick={onReset}
          className="text-slate-500 hover:text-slate-800 flex items-center gap-2 text-sm font-medium transition-colors px-4 py-2 rounded-lg hover:bg-slate-100"
        >
          <RefreshCcw className="w-4 h-4" />
          Generate Another
        </button>
      </div>
    </div>
  );
};

export default ResultView;
