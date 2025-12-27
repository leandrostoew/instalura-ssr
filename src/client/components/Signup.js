import React, { Component } from 'react';
import { Redirect } from 'react-router-dom';
import { signup } from '../logicas/SignupApi';
import './Signup.css';

class Signup extends Component {
    constructor() {
        super();
        this.state = {
            login: '',
            senha: '',
            confirmaSenha: '',
            urlPerfil: '',
            erros: [],
            sucesso: false
        };
    }

    handleChange = (event) => {
        const { name, value } = event.target;
        this.setState({ [name]: value });
    }

    validar = () => {
        const erros = [];
        const { login, senha, confirmaSenha, urlPerfil } = this.state;

        // Validação de URL (se preenchida)
        if (urlPerfil) {
            const urlRegex = /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i;
            if (!urlRegex.test(urlPerfil)) {
                erros.push('URL do perfil deve ser uma URL válida de imagem');
            }
        }

        // Cross-field validation: Login não pode ser igual à senha
        if (login === senha) {
            erros.push('Login não pode ser igual à senha');
        }

        // Cross-field validation: Verificação de senha
        if (senha !== confirmaSenha) {
            erros.push('Senha e confirmação de senha não coincidem');
        }

        return erros;
    }

    handleSubmit = async (event) => {
        event.preventDefault();
        
        const erros = this.validar();
        if (erros.length > 0) {
            this.setState({ erros });
            return;
        }

        try {
            await signup({
                login: this.state.login,
                senha: this.state.senha,
                urlPerfil: this.state.urlPerfil
            });
            
            this.setState({ 
                sucesso: true,
                erros: [],
                login: '',
                senha: '',
                confirmaSenha: '',
                urlPerfil: ''
            });
        } catch (error) {
            this.setState({ 
                erros: [error.message || 'Erro ao cadastrar usuário. Tente novamente.'],
                login: '',
                senha: '',
                confirmaSenha: '',
                urlPerfil: ''
            });
        }
    }

    render() {
        if (this.state.sucesso) {
            return <Redirect to="/login" />;
        }

        return (
            <div className="signup-container">
                <form className="signup-form" onSubmit={this.handleSubmit}>
                    <h2>Cadastro</h2>
                    
                    {this.state.erros.length > 0 && (
                        <ul className="erros-lista">
                            {this.state.erros.map((erro, index) => (
                                <li key={index}>{erro}</li>
                            ))}
                        </ul>
                    )}

                    <div className="campo">
                        <label htmlFor="login">Login *</label>
                        <input
                            type="text"
                            id="login"
                            name="login"
                            value={this.state.login}
                            onChange={this.handleChange}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label htmlFor="senha">Senha *</label>
                        <input
                            type="password"
                            id="senha"
                            name="senha"
                            value={this.state.senha}
                            onChange={this.handleChange}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label htmlFor="confirmaSenha">Confirmação de Senha *</label>
                        <input
                            type="password"
                            id="confirmaSenha"
                            name="confirmaSenha"
                            value={this.state.confirmaSenha}
                            onChange={this.handleChange}
                            required
                        />
                    </div>

                    <div className="campo">
                        <label htmlFor="urlPerfil">URL do Perfil</label>
                        <input
                            type="url"
                            id="urlPerfil"
                            name="urlPerfil"
                            value={this.state.urlPerfil}
                            onChange={this.handleChange}
                            placeholder="https://exemplo.com/imagem.jpg"
                        />
                    </div>

                    <button type="submit" className="botao-submit">
                        Cadastrar
                    </button>
                </form>
            </div>
        );
    }
}

export default Signup;

