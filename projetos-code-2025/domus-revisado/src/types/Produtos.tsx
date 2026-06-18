export interface Produtos {
    nome: string;
    descricao: string;
    descricaoCurta?: string;
    id: string | undefined;
    categorias: string[];
    imagens: string[];
    preco: number;
}