using System.ComponentModel.DataAnnotations;

namespace DomusEletro.ViewModels
{
    public class ProdutoRequestViewModel
    {

        [Required(ErrorMessage = "O nome do produto é obrigatório")]
        public required string Nome { get; set; }
        public string? Descricao { get; set; }
        [Required(ErrorMessage = "O preço do produto é obrigatório")]
        public required decimal Preco { get; set; }
        [Required(ErrorMessage = "Insira ao menos uma categoria")]
        public required List<string> Categorias { get; set; } = new();
        public List<string>? Imagens { get; set; } = new();
    }

}

