using DomusEletro.Context;
using DomusEletro.Domains;
using DomusEletro.Interface;
using DomusEletro.ViewModels;
using Microsoft.EntityFrameworkCore;

namespace DomusEletro.Repositories
{
    public class ProdutoRepository : IProdutoRepository
    {
        private readonly DomusEletroContext _context;

        public ProdutoRepository(DomusEletroContext context)
        {
            _context = context;
        }

        public async Task<bool> AtualizarAsync(int id, ProdutoRequestViewModel produtoAtualizado)
        {
           var produto = await _context.Produtos
                .Include(p => p.Categoria)
                .Include(p => p.ProdutosImagens)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (produto == null)
                throw new KeyNotFoundException("Produto não encontrado");

            produto.Nome = produtoAtualizado.Nome ?? produto.Nome;
            produto.Descricao = produtoAtualizado.Descricao;
            produto.Preco = produtoAtualizado.Preco;
            produto.Categoria.Clear();  
            
            var categorias = await ObterCategoriasAsync(produtoAtualizado.Categorias);

            foreach (var categoria in categorias)
            {
                produto.Categoria.Add(categoria);
            }

            if (produto.ProdutosImagens.Any())
            {
                _context.ProdutosImagens.RemoveRange(produto.ProdutosImagens);
                produto.ProdutosImagens.Clear();
            }
            if (produtoAtualizado.Imagens != null)
            {
                foreach (var imagem in produtoAtualizado.Imagens)
                {
                    produto.ProdutosImagens.Add(new ProdutosImagen
                    {
                        CaminhoImagem = imagem
                    });
                }
            }

            await _context.SaveChangesAsync();

            return true;
        }

        public async Task<ProdutoResponseViewModel> BuscarPorIdAsync(int id)
        {
            var produto = await _context.Produtos
                .Include(p => p.Categoria)
                .Include(p => p.ProdutosImagens)
                .FirstOrDefaultAsync(p => p.Id == id);

            return produto == null ? null : MapToResponse(produto);
        }


        private async Task<List<Categoria>> ObterCategoriasAsync(IEnumerable<string>? categorias)
        {
            var lista = new List<Categoria>();

            if (categorias == null)
                return lista;

            foreach (var nome in categorias
                .Where(n => !string.IsNullOrWhiteSpace(n))
                .Select(n => n.Trim())
                .Distinct(StringComparer.OrdinalIgnoreCase)
            )
            {
                var categoria = await _context.Categorias
                    .FirstOrDefaultAsync(c => c.Nome == nome);

                if (categoria == null)
                {
                    categoria = new Categoria
                    {
                        Nome = nome,
                    };
                    _context.Categorias.Add(categoria);
                }

                lista.Add(categoria);
            }

            return lista;
        }


        
        public async Task<ProdutoResponseViewModel> CadastrarAsync(ProdutoRequestViewModel produto)
        {
            var novoProduto = new Produto
            {
                Nome = produto.Nome,
                Descricao = produto.Descricao,
                Preco = produto.Preco
            };

            novoProduto.Categoria = await ObterCategoriasAsync(produto.Categorias);
            novoProduto.ProdutosImagens = produto.Imagens?
                .Select(img => new ProdutosImagen { CaminhoImagem = img })
                .ToList() ?? new List<ProdutosImagen>();

            _context.Produtos.Add(novoProduto);
            await _context.SaveChangesAsync();

            return MapToResponse(novoProduto);
        }

        public async Task<IEnumerable<ProdutoResponseViewModel>> ListarTodosAsync()
        {
            var produtos = await _context.Produtos
                .Include(p => p.Categoria)
                .Include(p => p.ProdutosImagens)
                .ToListAsync();

            return produtos.Select(MapToResponse);
        }


        public async Task<bool> RemoverAsync(int id)
        {
            var produto = await _context.Produtos
                .Include (p => p.Categoria)
                .Include (p => p.ProdutosImagens)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (produto == null)
                throw new KeyNotFoundException("Produto não encontrado");

            if (produto.ProdutosImagens.Any())
                _context.ProdutosImagens.RemoveRange(produto.ProdutosImagens);

            if (produto.Categoria.Any())
                produto.Categoria.Clear();

            _context.Produtos.Remove(produto);
            await _context.SaveChangesAsync();

            return true;
        }

        private static ProdutoResponseViewModel MapToResponse(Produto produto)
        {
            return new ProdutoResponseViewModel
            {
                Id = produto.Id,
                Nome = produto.Nome,
                Descricao = produto.Descricao,
                Preco = produto.Preco,
                Categorias = produto.Categoria.Select(c => c.Nome).ToList(),
                Imagens = produto.ProdutosImagens.Select(i => i.CaminhoImagem).ToList(),
            };
        }
    }
}
