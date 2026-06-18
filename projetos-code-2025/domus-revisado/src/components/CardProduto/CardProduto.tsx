import { useState } from 'react';
import { formatosService } from '../../services/formatosService';
import type { CardProdutoProps } from '../../types/CardProdutoProps';
import './CardProduto.css';
import imagem_default from '../../assets/eletrodomesticos_default.png';


export default function CardProduto({ nome, descricao, descricaoCurta, preco, imagem, id }: CardProdutoProps) {
    const [expandido, setExpandido] = useState(false);

    const textoExibido = descricaoCurta || (descricao && descricao.length > 90 ? descricao.substring(0, 90) + "..." : descricao);

    return (
        // <div key={id} className='cards'>
        //     {
        //         <div className='card_produto'>
        //             <img src={(imagem.length > 0) ? `http://localhost:5026/${imagem}` : imagem_default} alt={"Imagem do produto: " + (descricaoCurta || nome)}/>
        //             <h2>{nome}</h2>
        //             <p>
        //                 {expandido ? descricao : (textoExibido || "Descrição não informada")}
        //                 {descricao && descricao.length > (textoExibido || "").length && (
        //                     <button 
        //                         onClick={() => setExpandido(!expandido)} 
        //                         style={{ 
        //                             background: 'none', 
        //                             border: 'none', 
        //                             color: 'var(--corPrincipal)', 
        //                             cursor: 'pointer', 
        //                             marginLeft: '5px',
        //                             fontWeight: 'bold',
        //                             fontSize: '0.85rem'
        //                         }}
        //                     >
        //                         {expandido ? "Ver menos" : "Ver mais"}
        //                     </button>
        //                 )}
        //             </p>
        //             <span>{formatosService.PrecoBR(preco)} </span>
        //         </div>
        //     }
        // </div>

        <div key={id} className='card_produto'>
            <div className="card_produto_img_container">
                <img
                    src={(imagem.length > 0) ? `http://localhost:5026/${imagem}` : imagem_default} 
                        alt = { "Imagem do produto: " + (descricao || nome) }
                        />
            </div>
            <div className="card_produto_content">
                <h2>{nome}</h2>
                <p>{(descricao.length > 0) ? descricao : "Descrição não informada"}</p>
                <div className="card_produto_footer">
                    <span className="card_produto_preco">{formatosService.PrecoBR(preco)}</span>
                </div>
            </div>
        </div>

    )

}
