
import React from 'react';
import { GeneratedContent } from '../types';

interface ContentOutputProps {
  content: GeneratedContent | null;
  isLoading: boolean;
}

const ContentOutput: React.FC<ContentOutputProps> = ({ content, isLoading }) => {
  const [copied, setCopied] = React.useState(false);

  if (isLoading && !content) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-4 min-h-[500px] glass-effect rounded-2xl">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin [animation-duration:1.5s]"></div>
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-bold text-white">Codificando Viralidade...</h3>
          <p className="text-sm text-gray-400">Gerando texto estratégico e ilustração sob medida.</p>
        </div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-gray-900/20 border-2 border-dashed border-white/5 rounded-2xl min-h-[500px]">
        <h3 className="text-lg font-medium text-gray-400 mb-2">Pronto para a Estratégia?</h3>
        <p className="text-sm text-gray-500 max-w-xs">Defina o tema e clique em gerar para ver a mágica acontecer.</p>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(content.raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Imagem Gerada */}
      {content.imageUrl && (
        <div className="relative group overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
          <img 
            src={content.imageUrl} 
            alt="Ilustração do post" 
            className="w-full aspect-square md:aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 right-4 flex gap-2">
             <a 
              href={content.imageUrl} 
              download="viral-image.png"
              className="bg-black/50 backdrop-blur-md p-2 rounded-lg hover:bg-black/70 transition-colors text-white"
              title="Baixar Imagem"
             >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
             </a>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            <p className="text-[10px] text-white/60 font-medium uppercase tracking-[0.2em]">Visual AI Otimizado para Retenção</p>
          </div>
        </div>
      )}

      {/* Texto do Post */}
      <div className="bg-gray-900/40 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-white/5 px-6 py-4 border-b border-white/10 flex justify-between items-center">
          <span className="text-[10px] font-bold px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/30 uppercase tracking-tighter">
            Conteúdo para {content.params.platform}
          </span>
          <button 
            onClick={handleCopy}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              copied ? 'bg-green-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {copied ? "COPIADO!" : "COPIAR TEXTO"}
          </button>
        </div>
        
        <div className="p-8 whitespace-pre-wrap leading-relaxed text-gray-200 text-sm md:text-base font-medium selection:bg-indigo-500/30">
          {content.raw}
        </div>

        <div className="bg-white/5 p-4 flex justify-center gap-4 border-t border-white/5">
           <div className="text-[10px] text-gray-500 uppercase font-bold">Pronto para Publicar</div>
        </div>
      </div>
    </div>
  );
};

export default ContentOutput;
