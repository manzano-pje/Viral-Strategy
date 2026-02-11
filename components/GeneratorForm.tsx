
import React from 'react';
import { 
  ContentType, 
  Platform, 
  DaringLevel, 
  AuthorityLevel, 
  ContentStage, 
  ContentParameters,
  TechnicalDepth,
  CTAType,
  CreatorPositioning
} from '../types';

interface GeneratorFormProps {
  onSubmit: (params: ContentParameters) => void;
  isLoading: boolean;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = React.useState<ContentParameters>({
    type: ContentType.POST,
    theme: '',
    audience: '',
    objective: '',
    platform: Platform.LINKEDIN,
    daringLevel: DaringLevel.MODERADO,
    authorityLevel: AuthorityLevel.ESPECIALISTA,
    stage: ContentStage.EDUCACAO,
    dominantEmotion: 'Curiosidade',
    technicalDepth: TechnicalDepth.INTERMEDIARIO,
    ctaType: CTAType.COMENTARIO,
    creatorPositioning: CreatorPositioning.THOUGHT_LEADER
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClasses = "w-full bg-gray-900/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all";
  const labelClasses = "block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 ml-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClasses}>Tipo</label>
          <select name="type" value={formData.type} onChange={handleChange} className={inputClasses}>
            {Object.values(ContentType).map(type => <option key={type} value={type}>{type}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClasses}>Plataforma</label>
          <select name="platform" value={formData.platform} onChange={handleChange} className={inputClasses}>
            {Object.values(Platform).map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <input 
          type="text" 
          name="theme" 
          placeholder="Tema (Ex: IA no RH)"
          value={formData.theme} 
          onChange={handleChange} 
          className={inputClasses}
          required
        />
        <input 
          type="text" 
          name="audience" 
          placeholder="Público (Ex: Gestores de RH)"
          value={formData.audience} 
          onChange={handleChange} 
          className={inputClasses}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClasses}>Profundidade</label>
          <select name="technicalDepth" value={formData.technicalDepth} onChange={handleChange} className={inputClasses}>
            {Object.values(TechnicalDepth).map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClasses}>Objetivo CTA</label>
          <select name="ctaType" value={formData.ctaType} onChange={handleChange} className={inputClasses}>
            {Object.values(CTAType).map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClasses}>Posicionamento</label>
        <select name="creatorPositioning" value={formData.creatorPositioning} onChange={handleChange} className={inputClasses}>
          {Object.values(CreatorPositioning).map(v => <option key={v} value={v}>{v}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <div>
          <label className={labelClasses}>Autoridade</label>
          <select name="authorityLevel" value={formData.authorityLevel} onChange={handleChange} className={inputClasses}>
            {Object.values(AuthorityLevel).map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClasses}>Ousadia</label>
          <select name="daringLevel" value={formData.daringLevel} onChange={handleChange} className={inputClasses}>
            {Object.values(DaringLevel).map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClasses}>Estágio</label>
          <select name="stage" value={formData.stage} onChange={handleChange} className={inputClasses}>
            {Object.values(ContentStage).map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClasses}>Emoção</label>
          <input name="dominantEmotion" value={formData.dominantEmotion} onChange={handleChange} className={inputClasses} placeholder="Ex: Medo/Alívio" />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className={`w-full py-4 rounded-xl font-bold text-white transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 shadow-2xl ${
          isLoading 
          ? 'bg-gray-800 cursor-not-allowed' 
          : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:brightness-110'
        }`}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
        ) : "GERAR POST + ILUSTRAÇÃO"}
      </button>
    </form>
  );
};

export default GeneratorForm;
