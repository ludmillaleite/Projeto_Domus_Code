using DomusEletro.Domains;
using DomusEletro.ViewModels;

namespace DomusEletro.Interface
{
    public interface IUsuarioRepository
    {
        Task<Usuario?> ValidarEmailESenhaAsync(LoginViewModel login);

    }
}
