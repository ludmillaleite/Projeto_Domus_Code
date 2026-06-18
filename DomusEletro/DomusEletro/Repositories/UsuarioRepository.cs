using DomusEletro.Context;
using DomusEletro.Domains;
using DomusEletro.Interface;
using DomusEletro.Utils;
using DomusEletro.ViewModels;
using Microsoft.EntityFrameworkCore;

namespace DomusEletro.Repositories
{
    public class UsuarioRepository : IUsuarioRepository
    {
        private readonly DomusEletroContext _context;

        public UsuarioRepository(DomusEletroContext context)
        {
            _context = context;
        }

        public async Task<Usuario?> ValidarEmailESenhaAsync(LoginViewModel login)
        {
            var usuario = await _context.Usuarios
                .FirstOrDefaultAsync(u => u.Email == login.Email);

            if (usuario == null)
                return null;

            if (SenhaUtils.EstaHashada(usuario.Senha))
            {
                if (SenhaUtils.VerificarSenha(login.Senha, usuario.Senha))
                    return usuario;

                return null;
            }
            else
            {
                if (usuario.Senha == login.Senha)
                {
                    usuario.Senha = SenhaUtils.HashSenha(login.Senha);
                    await _context.SaveChangesAsync();
                    return usuario;
                }

                return null;
            }
        }
    }
}
