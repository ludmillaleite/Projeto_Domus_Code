using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace DomusEletro.Domains;

[Index("Nome", Name = "UQ__Categori__7D8FE3B2949376DB", IsUnique = true)]
public partial class Categoria
{
    [Key]
    public int Id { get; set; }

    [StringLength(100)]
    [Unicode(false)]
    public string Nome { get; set; } = null!;

    [ForeignKey("CategoriaId")]
    [InverseProperty("Categoria")]
    public virtual ICollection<Produto> Produtos { get; set; } = new List<Produto>();
}
