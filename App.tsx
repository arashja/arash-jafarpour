import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import UploadArea from './components/UploadArea';
import ResultView from './components/ResultView';
import { HEADSHOT_STYLES } from './constants';
import { HeadshotStyle, AppState } from './types';
import { generateHeadshot } from './services/geminiService';
import { Sparkles, AlertCircle, Wand2, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<HeadshotStyle>(HEADSHOT_STYLES[0]);
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;

    setAppState(AppState.GENERATING);
    setError(null);

    try {
      // Construct the full prompt
      let prompt = selectedStyle.promptFragment;
      if (selectedStyle.id === 'custom') {
        prompt = customPrompt.trim() || "Edit this image to look professional.";
      } else if (customPrompt.trim()) {
         prompt += ` Additional instructions: ${customPrompt.trim()}`;
      }

      const resultUrl = await generateHeadshot(selectedFile, prompt);
      setGeneratedImage(resultUrl);
      setAppState(AppState.SUCCESS);
    } catch (err: any) {
      setError(err.message || "Failed to generate image. Please try again.");
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setSelectedFile(null);
    setGeneratedImage(null);
    setCustomPrompt('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Main Content Container */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 md:p-10">
          
          {appState === AppState.SUCCESS && generatedImage && selectedFile ? (
            <ResultView 
              originalImage={selectedFile}
              resultImageUrl={generatedImage}
              onReset={handleReset}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Left Column: Upload */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">1. Upload Selfie</h2>
                  <p className="text-slate-500">Choose a casual photo. Ensure your face is clearly visible and well-lit.</p>
                </div>
                <UploadArea onFileSelect={handleFileSelect} currentFile={selectedFile} />
              </div>

              {/* Right Column: Settings & Action */}
              <div className="lg:col-span-7 space-y-8">
                <div className={`transition-opacity duration-300 ${!selectedFile ? 'opacity-50 pointer-events-none grayscale' : 'opacity-100'}`}>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">2. Choose Style</h2>
                  <p className="text-slate-500 mb-6">Select a preset or describe your own vision.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    {HEADSHOT_STYLES.map((style) => (
                      <button
                        key={style.id}
                        onClick={() => setSelectedStyle(style)}
                        className={`
                          relative p-4 rounded-xl border-2 text-left transition-all duration-200
                          ${selectedStyle.id === style.id 
                            ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' 
                            : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}
                        `}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-2xl">{style.icon}</span>
                          {selectedStyle.id === style.id && (
                            <div className="w-4 h-4 bg-indigo-600 rounded-full flex items-center justify-center">
                               <div className="w-1.5 h-1.5 bg-white rounded-full" />
                            </div>
                          )}
                        </div>
                        <h3 className={`font-semibold ${selectedStyle.id === style.id ? 'text-indigo-900' : 'text-slate-700'}`}>
                          {style.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{style.description}</p>
                      </button>
                    ))}
                  </div>

                  {/* Custom Prompt Area */}
                  <div className="space-y-3">
                    <label htmlFor="custom-prompt" className="block text-sm font-medium text-slate-700">
                      {selectedStyle.id === 'custom' ? 'Describe your edit (Required)' : 'Additional Instructions (Optional)'}
                    </label>
                    <div className="relative">
                      <textarea
                        id="custom-prompt"
                        rows={3}
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        placeholder={selectedStyle.id === 'custom' 
                          ? "e.g., Remove the background and replace it with a library..." 
                          : "e.g., Make the lighting warmer, remove my glasses..."}
                        className="w-full rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-indigo-500 pl-4 pr-4 pt-3 pb-3 text-sm"
                      />
                      <div className="absolute bottom-3 right-3 text-slate-300">
                        <Wand2 className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Generate Button */}
                <div className="pt-4">
                  <button
                    onClick={handleGenerate}
                    disabled={!selectedFile || appState === AppState.GENERATING || (selectedStyle.id === 'custom' && !customPrompt.trim())}
                    className={`
                      w-full py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg transition-all duration-200
                      ${!selectedFile || appState === AppState.GENERATING || (selectedStyle.id === 'custom' && !customPrompt.trim())
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
                        : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200 hover:-translate-y-1'}
                    `}
                  >
                    {appState === AppState.GENERATING ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        Processing with Gemini...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-6 h-6" />
                        Generate Headshot
                      </>
                    )}
                  </button>
                  
                  {error && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-700 animate-shake">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <p className="text-sm font-medium">{error}</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}
        </div>

        {/* Features/Info Grid (Only visible when not in Result view) */}
        {appState !== AppState.SUCCESS && (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 font-bold">1</div>
                <h3 className="font-bold text-slate-900 mb-2">Upload Photo</h3>
                <p className="text-sm text-slate-500">Upload any casual selfie. The AI works best with good lighting and a clear view of your face.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4 font-bold">2</div>
                <h3 className="font-bold text-slate-900 mb-2">Gemini Processing</h3>
                <p className="text-sm text-slate-500">Gemini 2.5 Flash Image analyzes your features and reconstructs the image based on your prompt.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-4 font-bold">3</div>
                <h3 className="font-bold text-slate-900 mb-2">Professional Result</h3>
                <p className="text-sm text-slate-500">Download your new high-quality headshot ready for LinkedIn or your resume.</p>
              </div>
           </div>
        )}

      </main>
    </div>
  );
};

export default App;
