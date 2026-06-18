using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace DomusEletro.Domains;

public partial class ProdutosImagen
{
    [Key]
    public int Id { get; set; }

    public int ProdutoId { get; set; }

    [StringLength(255)]
    public string CaminhoImagem { get; set; } = null!;

    [ForeignKey("ProdutoId")]
    [InverseProperty("ProdutosImagens")]
    public virtual Produto Produto { get; set; } = null!;
}
