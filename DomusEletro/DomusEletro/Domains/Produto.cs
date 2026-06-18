using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace DomusEletro.Domains;

[Table("Produto")]
public partial class Produto
{
    [Key]
    public int Id { get; set; }

    [StringLength(150)]
    [Unicode(false)]
    public string Nome { get; set; } = null!;

    [StringLength(1000)]
    [Unicode(false)]
    public string? Descricao { get; set; }

    [Column(TypeName = "decimal(10, 2)")]
    public decimal Preco { get; set; }

    [InverseProperty("Produto")]
    public virtual ICollection<ProdutosImagen> ProdutosImagens { get; set; } = new List<ProdutosImagen>();

    [ForeignKey("ProdutoId")]
    [InverseProperty("Produtos")]
    public virtual ICollection<Categoria> Categoria { get; set; } = new List<Categoria>();
}
