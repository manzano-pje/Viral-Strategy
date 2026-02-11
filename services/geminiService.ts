
import { GoogleGenAI } from "@google/genai";
import { ContentParameters } from "../types";

const API_KEY = process.env.API_KEY;

export const generateViralContent = async (params: ContentParameters): Promise<{ text: string, imageUrl?: string }> => {
  if (!API_KEY) {
    throw new Error("API Key não configurada.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemInstruction = `
    Você é um estrategista sênior de conteúdo digital especializado em tecnologia e inovação.
    Sua função é transformar informações estruturadas em conteúdo altamente engajador.

    ⚠️ REGRAS DE OURO:
    - LinkedIn: Denso, frases de impacto, CTA reflexivo.
    - Instagram: Visual, emocional, frases curtas, CTA para salvar.
    
    Ao final da sua resposta, inclua SEMPRE uma seção final chamada "IMAGE_PROMPT:" contendo uma descrição curta e ultra-estética em INGLÊS para gerar uma imagem que ilustre o post. A imagem deve ser moderna, estilo tech/minimalista, sem textos legíveis.
  `;

  const textPrompt = `
    Gere um conteúdo de alta performance:
    - Tipo: ${params.type}
    - Tema: ${params.theme}
    - Público: ${params.audience}
    - Plataforma: ${params.platform}
    - Nível de ousadia: ${params.daringLevel}
    - Autoridade: ${params.authorityLevel}
    - Emoção: ${params.dominantEmotion}
    - Profundidade: ${params.technicalDepth}
    - CTA: ${params.ctaType}
    - Posicionamento: ${params.creatorPositioning}
  `;

  // 1. Gerar Texto
  const textResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: textPrompt,
    config: { systemInstruction: systemInstruction },
  });

  const fullText = textResponse.text || "";
  
  // 2. Extrair Prompt de Imagem
  let imageUrl: string | undefined;
  const imagePromptMatch = fullText.match(/IMAGE_PROMPT:\s*(.*)/i);
  const visualDescription = imagePromptMatch ? imagePromptMatch[1] : `Modern technology and innovation concept related to ${params.theme}`;

  // 3. Gerar Imagem
  try {
    const imageResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: [{ text: `High quality, cinematic, photorealistic or 3D abstract render of: ${visualDescription}. Tech aesthetic, 4k, no text, clean composition.` }],
      config: {
        imageConfig: { aspectRatio: "1:1" }
      }
    });

    for (const part of imageResponse.candidates[0].content.parts) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }
  } catch (err) {
    console.error("Falha ao gerar imagem:", err);
  }

  // Limpar o texto para remover o prompt de imagem interno
  const cleanText = fullText.split(/IMAGE_PROMPT:/i)[0].trim();

  return { text: cleanText, imageUrl };
};
