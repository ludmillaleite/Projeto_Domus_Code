import { Nav, Navbar } from "react-bootstrap";
import './Header.css'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie'; // caso surja erro, corrigir com quick-fix, ou: npm install --save-dev @types/js-cookie
import DomusEletro from "../../assets/DomusEletro.png"

export default function Header() {


    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const isLoggedIn = useMemo(() => {
        return !!Cookies.get('auth_token'); // substituir pelo nome do cookie, caso diferente
    }, []);

    const handleLogout = () => {
        Cookies.remove('auth_token'); // Remove o cookie de autenticação; 
        navigate('/');
        window.location.reload(); // Recarrega a página para forçar re-render (alternativo a um state global)
    };

    const handleSearch = () => {
        if (!searchTerm.trim()) return; // ignora buscas vazias
        // console.log('Buscando por:', searchTerm);
        navigate(`/produtos/pesquisa?query=${encodeURIComponent(searchTerm)}`); //apenas executa o navigate concatenando a URL fixa de pesquisa com o termo pesquisado
        setSearchTerm("");
    };

    const handleKeyDown = (evento: React.KeyboardEvent<HTMLInputElement>) => {
        if (evento.key === 'Enter') {
            handleSearch();
        }
    }

    return (
        <header>
            <Navbar expand="md" className="container_geral container_header">
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto conteudo-nav">

                        <Nav.Item>
                            <Link to="/">
                                <svg className="icone_home" xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512">
                                    <path fill="currentColor"
                                        d="M256 32a224 224 0 1 1 0 448 224 224 0 1 1 0-448zm0 480a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM240 352l0-64 32 0 0 64-32 0zm-32 0l-24 0c-13.3 0-24-10.7-24-24l0-121.1 96-74.7 96 74.7 0 121.1c0 13.3-10.7 24-24 24l-24 0 0-64c0-17.7-14.3-32-32-32l-32 0c-17.7 0-32 14.3-32 32l0 64zM128 231.8l0 96.2c0 30.9 25.1 56 56 56l144 0c30.9 0 56-25.1 56-56l0-96.2 6.2 4.8c7 5.4 17 4.2 22.5-2.8s4.2-17-2.8-22.5l-144-112c-5.8-4.5-13.9-4.5-19.6 0l-144 112c-7 5.4-8.2 15.5-2.8 22.5s15.5 8.2 22.5 2.8l6.2-4.8z" />
                                </svg>
                            </Link>
                        </Nav.Item>

                        <Nav.Item className="busca" id="box_busca">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 512 512">
                                <path fill="currentColor"
                                    d="M368 208a160 160 0 1 0 -320 0 160 160 0 1 0 320 0zM337.1 371.1C301.7 399.2 256.8 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208c0 48.8-16.8 93.7-44.9 129.1L505 471c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0L337.1 371.1z" />
                            </svg>
                            <input className="input-pesquisa"
                                type="text"
                                value={searchTerm}
                                onChange={p => setSearchTerm(p.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder='pesquisar'
                            />
                        </Nav.Item>

                        {
                            isLoggedIn ? (

                                <Nav.Item className='botoes_direita'>
                                    <Link to={"/produtos/cadastro"} title='Cadastrar novos produtos'>
                                        <svg className="add" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                                            <path fill="currentColor" d="M240 48c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 192-192 0c-8.8 0-16 7.2-16 16s7.2 16 16 16l192 0 0 192c0 8.8 7.2 16 16 16s16-7.2 16-16l0-192 192 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-192 0 0-192z" />
                                        </svg>
                                    </Link>
                                    <button onClick={handleLogout} title='Sair / Finalizar sessão'>
                                        <svg className="logout" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                                            <path fill="currentColor" d="M18.3 261.7c-3.1-3.1-3.1-8.2 0-11.3l144-144c2.3-2.3 5.7-3 8.7-1.7l0 0c3 1.2 4.9 4.2 4.9 7.4l0 88c0 4.4 3.6 8 8 8l120 0c17.7 0 32 14.3 32 32l0 32c0 17.7-14.3 32-32 32l-120 0c-4.4 0-8 3.6-8 8l0 88c0 3.2-1.9 6.2-4.9 7.4s-6.4 .6-8.7-1.7l-144-144zM151 95L7 239c-9.4 9.4-9.4 24.6 0 33.9l0 0 144 144c6.9 6.9 17.2 8.9 26.2 5.2S192 409.7 192 400l0-80 112 0c26.5 0 48-21.5 48-48l0-32c0-26.5-21.5-48-48-48l-112 0 0-80c0-9.7-5.8-18.5-14.8-22.2S157.9 88.2 151 95zM328 464c-4.4 0-8 3.6-8 8s3.6 8 8 8l88 0c53 0 96-43 96-96l0-256c0-53-43-96-96-96l-88 0c-4.4 0-8 3.6-8 8s3.6 8 8 8l88 0c44.2 0 80 35.8 80 80l0 256c0 44.2-35.8 80-80 80l-88 0z" />
                                        </svg>
                                    </button>
                                </Nav.Item>
                            ) : (
                                <Nav.Item>
                                    <Link to={"/login"} title='Fazer login'>
                                        <img className="logoDomus add" src={DomusEletro} alt="" />
                                    </Link>
                                </Nav.Item>
                            )
                        }

                    </Nav>
                </Navbar.Collapse>
                <Navbar.Toggle aria-controls="basic-navbar-nav" className='ms-auto' />
            </Navbar>
        </header>
    )
}
