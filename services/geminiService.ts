
import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const playPoemAudio = async (text: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Lê este poema para uma criança de 6 anos com calma e alegria: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const binaryString = atob(base64Audio);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      const dataInt16 = new Int16Array(bytes.buffer);
      const buffer = audioContext.createBuffer(1, dataInt16.length, 24000);
      const channelData = buffer.getChannelData(0);
      for (let i = 0; i < dataInt16.length; i++) {
        channelData[i] = dataInt16[i] / 32768.0;
      }

      const source = audioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContext.destination);
      source.start();
      return true;
    }
  } catch (error) {
    console.error("Erro ao gerar áudio:", error);
  }
  return false;
};

export const analyzeWriting = async (question: string, userAnswer: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Questão: ${question}\nResposta do aluno: ${userAnswer}\n\nAnalisa se a resposta está correta. Se for um exercício de frase, valoriza se o aluno tentou escrever uma frase completa com sentido, ignorando pequenos erros de ortografia comuns no 1º ano. Dá um feedback carinhoso e motivador em português de Portugal. Responde apenas em formato JSON: {"correct": boolean, "feedback": string}.`,
    config: {
      responseMimeType: "application/json",
    }
  });
  
  const text = response.text;
  if (!text) return { correct: false, feedback: "Boa tentativa! Vamos tentar outra vez?" };

  try {
    return JSON.parse(text.trim());
  } catch (e) {
    return { correct: false, feedback: "Boa tentativa! Vamos tentar outra vez?" };
  }
};

export const chatWithNoe = async (history: { role: string, parts: { text: string }[] }[], message: string) => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: 'Tu és o Noé, o menino que adora nadar no poema. És amigável, falas de forma simples para crianças do 1º ano (6 anos). Adoras nadar, mas sabes que a chuva e o frio te podem constipar. Incentiva a leitura e a escrita.',
    },
  });

  const result = await chat.sendMessage({ message });
  return result.text || "Olá! Vamos continuar a aprender juntos!";
};
