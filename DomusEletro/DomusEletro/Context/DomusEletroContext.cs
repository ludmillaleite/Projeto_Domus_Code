using System;
using System.Collections.Generic;
using DomusEletro.Domains;
using Microsoft.EntityFrameworkCore;

namespace DomusEletro.Context;

public partial class DomusEletroContext : DbContext
{
    public DomusEletroContext()
    {
    }

    public DomusEletroContext(DbContextOptions<DomusEletroContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Categoria> Categorias { get; set; }

    public virtual DbSet<Produto> Produtos { get; set; }

    public virtual DbSet<ProdutosImagen> ProdutosImagens { get; set; }

    public virtual DbSet<Usuario> Usuarios { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Server=D22S20-1252908\\MSSQLSERVER2;Database=DomusEletro;User Id=sa;Password=Senai@134;Encrypt=True;TrustServerCertificate=True;");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Categoria>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Categori__3214EC0775BDDA68");
        });

        modelBuilder.Entity<Produto>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Produto__3214EC07EC458028");

            entity.HasMany(d => d.Categoria).WithMany(p => p.Produtos)
                .UsingEntity<Dictionary<string, object>>(
                    "ProdutoCategoria",
                    r => r.HasOne<Categoria>().WithMany()
                        .HasForeignKey("CategoriaId")
                        .HasConstraintName("FK_ProdutoCategorias_Categorias"),
                    l => l.HasOne<Produto>().WithMany()
                        .HasForeignKey("ProdutoId")
                        .HasConstraintName("FK_ProdutoCategorias_Produtos"),
                    j =>
                    {
                        j.HasKey("ProdutoId", "CategoriaId").HasName("PK__ProdutoC__D3BD3CFD601058E8");
                        j.ToTable("ProdutoCategorias");
                    });
        });

        modelBuilder.Entity<ProdutosImagen>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Produtos__3214EC077A47F718");

            entity.HasOne(d => d.Produto).WithMany(p => p.ProdutosImagens).HasConstraintName("FK_ProdutoImagens_Produtos");
        });

        modelBuilder.Entity<Usuario>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Usuarios__3214EC071156B6FC");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
