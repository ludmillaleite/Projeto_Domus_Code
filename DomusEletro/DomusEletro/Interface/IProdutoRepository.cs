
using DomusEletro.ViewModels;

namespace DomusEletro.Interface
{
    public interface IProdutoRepository
    {
        Task<bool> AtualizarAsync(int id, ProdutoRequestViewModel request);
        Task<ProdutoResponseViewModel?> BuscarPorIdAsync(int id);
        Task<ProdutoResponseViewModel> CadastrarAsync(ProdutoRequestViewModel request);
        Task<IEnumerable<ProdutoResponseViewModel>> ListarTodosAsync();
        Task<bool> RemoverAsync(int id);

    }
}
