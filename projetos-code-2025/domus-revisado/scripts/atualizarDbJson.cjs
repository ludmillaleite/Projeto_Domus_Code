const fs = require('fs');
const path = require('path');

// Carregar variáveis do .env manualmente para evitar dependências externas
try {
  const envPath = path.join(__dirname, '../.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    envContent.split(/\r?\n/).forEach(line => {
      const parts = line.split('=');
      if (parts.length >= 2) {
        const key = parts[0].trim();
        const val = parts.slice(1).join('=').trim();
        if (key && val) {
          process.env[key] = val;
        }
      }
    });
  }
} catch (e) {
  console.warn('Não foi possível carregar o arquivo .env:', e.message);
}

const apiKey = process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error('ERRO: A chave de API do Gemini (VITE_GEMINI_API_KEY) não foi encontrada no .env ou nas variáveis de ambiente.');
  process.exit(1);
}

const dbPath = path.join(__dirname, '../api/db.json');

if (!fs.existsSync(dbPath)) {
  console.error(`ERRO: O arquivo db.json não foi encontrado em: ${dbPath}`);
  process.exit(1);
}

const dbData = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
const produtos = dbData.produtos;

if (!produtos || !Array.isArray(produtos)) {
  console.error('ERRO: Estrutura inválida em db.json. Não foi encontrada a chave "produtos".');
  process.exit(1);
}

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function gerarDescricaoGemini(produto) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`;
  
  // Extrair marca simples a partir do nome do produto
  const marcasConhecidas = ["brastemp", "electrolux", "philco", "britânia", "britania", "mondial", "panasonic", "midea", "suggar", "elgin", "black"];
  let marca = "Não informada";
  const nomeLower = produto.nome.toLowerCase();
  for (const m of marcasConhecidas) {
    if (nomeLower.includes(m)) {
      marca = m.charAt(0).toUpperCase() + m.slice(1);
      break;
    }
  }

  const prompt = `
Sua tarefa é criar descrições comerciais profissionais para produtos cadastrados em uma loja de eletrodomésticos.

REGRAS:
- Utilize linguagem clara, persuasiva e profissional.
- Destaque os principais benefícios para o cliente, não apenas as características técnicas.
- Não invente informações que não foram fornecidas.
- Evite repetir palavras excessivamente.
- O texto (campo 'descricao') deve ter entre 80 e 150 palavras.
- Gere também uma versão curta da descrição (campo 'descricaoCurta') que deve ser um resumo de até 30 palavras.

DADOS DO PRODUTO:
Nome: ${produto.nome}
Marca: ${marca}
Categoria: ${produto.categorias.join(', ')}
Características:
${produto.descricao}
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

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Erro na API do Gemini: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  const textResponse = data.candidates[0].content.parts[0].text;
  return JSON.parse(textResponse);
}

async function migrarProdutos() {
  console.log(`Iniciando migração de ${produtos.length} produtos em db.json...`);
  let sucessos = 0;
  let falhas = 0;
  let pulados = 0;

  for (let i = 0; i < produtos.length; i++) {
    const produto = produtos[i];
    
    // Pula se já foi migrado com sucesso na rodada anterior
    if (produto.descricaoCurta && produto.descricao && produto.descricao.length > 150) {
      pulados++;
      continue;
    }
    
    console.log(`[${i + 1}/${produtos.length}] Processando: "${produto.nome}" (ID: ${produto.id})...`);
    
    try {
      // 4.5 segundos de delay para evitar limite de 15 RPM da API gratuita do Gemini 2.0
      await delay(4500);
      
      const resultado = await gerarDescricaoGemini(produto);
      
      produto.descricao = resultado.descricao;
      produto.descricaoCurta = resultado.descricaoCurta;
      sucessos++;
      console.log(` -> Sucesso! Descrição curta: "${produto.descricaoCurta}"`);
    } catch (error) {
      console.error(` -> Erro ao processar "${produto.nome}":`, error.message);
      falhas++;
    }
  }

  console.log(`\nProdutos pulados (já migrados): ${pulados}`);

  // Gravar no arquivo db.json
  if (sucessos > 0) {
    dbData.produtos = produtos;
    fs.writeFileSync(dbPath, JSON.stringify(dbData, null, 2), 'utf-8');
    console.log(`\nGravação concluída no arquivo db.json!`);
  }

  console.log(`\nResumo da migração:`);
  console.log(`- Sucessos: ${sucessos}`);
  console.log(`- Falhas: ${falhas}`);
}

migrarProdutos();
