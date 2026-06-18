using DomusEletro.Domains;
using DomusEletro.ViewModels;
using Google.GenAI;
using System.Reflection.PortableExecutable;

namespace DomusEletro.Services
{
    public class MelhoradorDeDescricao
    {

        private readonly string _apiKey;

        public MelhoradorDeDescricao(IConfiguration configuration)
        {
            _apiKey =
                configuration["Gemini:ApiKey"] ??
                Environment.GetEnvironmentVariable("GEMINI_API_KEY") ??
                throw new Exception("API Key não configurada");
        }

        public async Task<string> MelhorarDescricao(ProdutoRequestViewModel produto)
        {
            if (string.IsNullOrEmpty(_apiKey))
                return ("API Key não configurada");

            try
            {
                var client = new Client(apiKey: _apiKey);

                var prompt = $@"Sua tarefa é criar descrições comerciais profissionais para produtos a serem cadastrados em uma loja de eletrodomésticos, 
levando em consideração o nome, a categoria e a descrição para ser melhorada.

REGRAS:
- Utilize linguagem clara, persuasiva e profissional.
- Destaque os principais benefícios para o cliente, não apenas as características técnicas.
- Não invente informações que não foram fornecidas.
- Evite repetir palavras excessivamente.
- O texto (campo 'descricao') deve ter entre 80 e 150 palavras.
- Responda somente com a descrição do produto.

DADOS DO PRODUTO:
Nome: {produto.Nome}
Categoria: {produto.Categorias}
Descrição para ser melhorada: {produto.Descricao}
";

                var response = await client.Models.GenerateContentAsync(
                    model: "gemini-2.5-flash-lite",
                    contents: prompt
                );

                var result = response.Text?.Trim() ?? "";
               
                return (result);
            }
            catch (Exception ex)
            {
                return ($"Erro IA: {ex.Message}");
            }
        }
    }
}
