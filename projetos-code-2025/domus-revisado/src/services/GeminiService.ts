import axios from 'axios';

interface GeminiResponse {
  descricao: string;
  descricaoCurta: string;
}

export const gerarDescricaoComercial = async (
  nome: string,
  categoria: string,
  caracteristicas: string,
  marca?: string
): Promise<GeminiResponse> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Chave de API do Gemini (VITE_GEMINI_API_KEY) não está configurada no arquivo .env.");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`;

  const prompt = `
Sua tarefa é criar descrições comerciais profissionais para produtos a serem cadastrados em uma loja de eletrodomésticos.

REGRAS:
- Utilize linguagem clara, persuasiva e profissional.
- Destaque os principais benefícios para o cliente, não apenas as características técnicas.
- Não invente informações que não foram fornecidas.
- Evite repetir palavras excessivamente.
- O texto (campo 'descricao') deve ter entre 80 e 150 palavras.

DADOS DO PRODUTO:
Nome: ${nome}
Marca: ${marca || 'Não informada'}
Categoria: ${categoria}
Características:
${caracteristicas}
`;

  const requestBody = {
    contents: [
      {
        parts: [
          {
            text: prompt
          }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          descricao: { type: "STRING" },
          descricaoCurta: { type: "STRING" }
        },
        required: ["descricao", "descricaoCurta"]
      }
    }
  };

  const resposta = await axios.post(url, requestBody, {
    headers: {
      'Content-Type': 'application/json'
    }
  });

  const textResponse = resposta.data.candidates[0].content.parts[0].text;
  return JSON.parse(textResponse) as GeminiResponse;
};
