
import React, { useState } from 'react';
import Header from './components/Header';
import GeneratorForm from './components/GeneratorForm';
import ContentOutput from './components/ContentOutput';
import { ContentParameters, GeneratedContent } from './types';
import { generateViralContent } from './services/geminiService';

const App: React.FC = () => {
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (params: ContentParameters) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateViralContent(params);
      setGeneratedContent({
        raw: result.text,
        imageUrl: result.imageUrl,
        timestamp: Date.now(),
        params
      });
      
      // Scroll to top of content area
      const outputArea = document.getElementById('output-area');
      if (outputArea) {
        outputArea.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Ocorreu um erro inesperado.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12 flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          <div className="w-full lg:w-[35%] lg:sticky lg:top-24 space-y-6">
            <div className="glass-effect rounded-2xl p-6 shadow-2xl border-indigo-500/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  <span className="text-indigo-400 font-bold text-xs">01</span>
                </div>
                <h2 className="text-lg font-bold text-white tracking-tight">Setup Estratégico</h2>
              </div>
              <GeneratorForm onSubmit={handleGenerate} isLoading={isLoading} />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-400 text-xs animate-pulse">
                {error}
              </div>
            )}
          </div>

          <div id="output-area" className="w-full lg:w-[65%] min-h-[600px]">
            <ContentOutput content={generatedContent} isLoading={isLoading} />
          </div>

        </div>
      </main>

      <footer className="mt-20 pt-12 pb-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
            ViralStrategy AI v2.0 &bull; Creative Intelligence
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
