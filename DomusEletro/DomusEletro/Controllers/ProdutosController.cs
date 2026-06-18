using DomusEletro.Context;
using DomusEletro.Interface;
using Microsoft.AspNetCore.Http;
using DomusEletro.ViewModels;
using Microsoft.AspNetCore.Mvc;
using DomusEletro.Services;

namespace DomusEletro.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProdutosController : ControllerBase
    {
        private readonly IProdutoRepository _produtoRepository;
        private readonly MelhoradorDeDescricao _melhoradorDeDescricao;

        public ProdutosController(IProdutoRepository produtoRepository, MelhoradorDeDescricao melhoradorDeDescricao)
        {
            _produtoRepository = produtoRepository;
            _melhoradorDeDescricao = melhoradorDeDescricao;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            try
            {
                var produtos = await _produtoRepository.ListarTodosAsync();
                return Ok(produtos);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { mensagem = "Erro ao listar os produtos", erro = ex.Message });
            }
        }



        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var produto = await _produtoRepository.BuscarPorIdAsync(id);
                if (produto == null)
                    return NotFound(new { mensagem = "Produto não encontrado" });

                return Ok(produto);

            }
            catch (Exception ex)
            {
                return StatusCode(500, new { mensagem = "Erro ao obter o produto", erro = ex.Message });
            }

        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, ProdutoRequestViewModel request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            try
            {
                var resultado = await _produtoRepository.AtualizarAsync(id, request);

                if (!resultado)
                    return NotFound(new { mensagem = "Produto não encontrado" });

                return NoContent();
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensagem = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { mensagem = "Erro ao atualizar o produto", erro = ex.Message });
            }
        }


        [HttpPost]
        public async Task<IActionResult> Post(ProdutoRequestViewModel request)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            string descricaoMelhorada =  await _melhoradorDeDescricao.MelhorarDescricao(request);
            request.Descricao = descricaoMelhorada;

            try
            {
                var produto = await _produtoRepository.CadastrarAsync(request);
                return CreatedAtAction(nameof(GetById), new { id = produto.Id }, produto);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensagem = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { mensagem = "Erro ao cadastrar o produto", erro = ex.Message });
            }

        }


        [HttpDelete("{id}")]

        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var resultado = await _produtoRepository.RemoverAsync(id);

                if (!resultado)
                    return NotFound(new { mensagem = "Produto não encontrado" });

                return Ok(new { mensagem = "Produto deletado com sucesso" });


            }
            catch(Exception ex)
            {
                return StatusCode(500, new { mensagem = "Erro ao excluir o produto", erro = ex.Message });
            }
        }

    }
}
