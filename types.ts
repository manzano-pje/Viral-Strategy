
export enum ContentType {
  POST = 'Post',
  CARROSSEL = 'Carrossel',
  ROTEIRO_VIDEO = 'Roteiro de Vídeo',
  SHORTS = 'Shorts'
}

export enum Platform {
  LINKEDIN = 'LinkedIn',
  INSTAGRAM = 'Instagram',
  AMBAS = 'Ambas'
}

export enum DaringLevel {
  MODERADO = 'Moderado',
  ALTO = 'Alto',
  DISRUPTIVO = 'Disruptivo'
}

export enum AuthorityLevel {
  INICIANTE = 'Iniciante',
  ESPECIALISTA = 'Especialista',
  FOUNDER = 'Founder',
  MARCA = 'Marca'
}

export enum ContentStage {
  DESCOBERTA = 'Descoberta',
  EDUCACAO = 'Educação',
  POSICIONAMENTO = 'Posicionamento',
  CONVERSAO = 'Conversão'
}

export enum TechnicalDepth {
  BASICO = 'Básico (Conceitual)',
  INTERMEDIARIO = 'Intermediário (Prático)',
  AVANCADO = 'Avançado (Estratégico)',
  DEEP_DIVE = 'Deep Dive (Hardcore/Técnico)'
}

export enum CTAType {
  COMENTARIO = 'Comentário Reflexivo',
  COMPARTILHAR = 'Compartilhamento/Viral',
  SALVAR = 'Salvar para Consultar',
  DM = 'Chamar na DM / Lead Gen',
  FOLLOW = 'Seguir/Inscrição'
}

export enum CreatorPositioning {
  THOUGHT_LEADER = 'Thought Leader (Visão de Futuro)',
  EDUCADOR = 'Educador Prático (How-to)',
  VISIONARIO = 'Visionário Disruptivo',
  CRITICO = 'Crítico de Indústria',
  CURADOR = 'Curador de Tendências'
}

export interface ContentParameters {
  type: ContentType;
  theme: string;
  audience: string;
  objective: string;
  platform: Platform;
  daringLevel: DaringLevel;
  authorityLevel: AuthorityLevel;
  stage: ContentStage;
  dominantEmotion: string;
  technicalDepth: TechnicalDepth;
  ctaType: CTAType;
  duration?: string;
  creatorPositioning: CreatorPositioning;
}

export interface GeneratedContent {
  raw: string;
  imageUrl?: string;
  timestamp: number;
  params: ContentParameters;
}
