import axios from "axios";
import type { Produtos } from "../types/Produtos";

const urlBase = "http://localhost:5026/api";
//http://localhost:5026/api/Produtos

export const getProdutos = async (): Promise<Produtos[]> => {
    try {
        const resposta = await axios.get(`${urlBase}/produtos`)
        return resposta.data
    } catch (error) {
        console.error("Erro ao buscar os dados: ", error);
        throw error;
    }
}


export const deleteProdutos = async (idProduto: string): Promise<void> => {
    try {
        await axios.delete(`${urlBase}/produtos/${idProduto}`)
    } catch (error) {
        console.error("Erro ao deletar o Produto: ", error)
        throw error;
    }
}

export const enviarFotoParaAPI = async (file: File): Promise<string | undefined> => {
    const formData = new FormData();
    formData.append("file", file);

    try {
        const res = await axios.post(`${urlBase}/uploads`, formData, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        return res.data.filename;
    } catch (error) {
        console.error("Erro ao upload da imagem: ", error);
        return undefined;
    }
};

export const postProduto = async (Produtos1: Produtos): Promise<void> => {
    try {
        await axios.post (`${urlBase}/produtos`, Produtos1);
    } catch (error) {
        console.error ("Erro ao cadastrar o Produto: ", error);
        throw error;
    }
};

export const putProduto = async (produto: Produtos): Promise<void> => {
  try {
    if (!produto.id) {
      throw new Error("ID do produto não informado");
    }
    await axios.put(`${urlBase}/produtos/${produto.id}`, produto);
  } catch (error) {
    console.error("Erro ao atualizar o produto", error);
    throw error;
  }
}