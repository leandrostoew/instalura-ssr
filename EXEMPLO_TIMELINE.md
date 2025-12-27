# Exemplo de Integração do Botão de Excluir no Timeline

Este arquivo mostra como integrar o botão de excluir no componente Timeline.js.

## Exemplo Completo de Timeline.js

```javascript
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { lista, comenta, like, apaga } from '../actions/actionCreators';
// ... outros imports

class Timeline extends Component {
    // ... código existente do componente ...

    render() {
        return (
            <div className="fotos container">
                {this.props.fotos.map(foto => (
                    <div key={foto.id} className="foto">
                        {/* ... conteúdo existente da foto ... */}
                        
                        {/* Adicionar botão de excluir */}
                        <button 
                            onClick={() => this.props.apaga(foto.id)}
                            className="foto__botao-excluir"
                        >
                            Excluir
                        </button>
                    </div>
                ))}
            </div>
        );
    }
}

// mapStateToProps existente
const mapStateToProps = state => {
    return { fotos: state.timeline.fotos };
};

// mapDispatchToProps - ADICIONAR apaga aqui
const mapDispatchToProps = dispatch => {
    return {
        lista: (urlPerfil) => {
            dispatch(lista(urlPerfil));
        },
        comenta: (fotoId, novoComentario) => {
            dispatch(comenta(fotoId, novoComentario));
        },
        like: (fotoId, liker) => {
            dispatch(like(fotoId, liker));
        },
        apaga: (fotoId) => {
            dispatch(apaga(fotoId));
        }
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(Timeline);
```

## CSS para o Botão de Excluir

Adicione este CSS ao arquivo de estilos da Timeline:

```css
.foto__botao-excluir {
    background: #dc3545;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 700;
    margin-top: 0.5rem;
    transition: background 0.3s ease;
}

.foto__botao-excluir:hover {
    background: #c82333;
}
```

## Verificação

Após a integração:
1. O botão "Excluir" deve aparecer em cada foto
2. Ao clicar, a foto deve ser removida da lista
3. Uma mensagem de sucesso deve ser exibida
4. Em caso de erro, uma mensagem de erro deve ser exibida

