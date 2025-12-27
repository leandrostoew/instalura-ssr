# Instruções de Implementação - Instalura SSR

Este documento contém as instruções para integrar as funcionalidades implementadas no projeto base instalura-ssr.

## Funcionalidades Implementadas

### 1. ✅ Página "Sobre a Instalura"
**Localização:** `sobre/sobre.html`

A página estática foi criada com HTML e CSS. Para acessá-la, abra o arquivo `sobre/sobre.html` no navegador.

**Estrutura criada:**
- `sobre/sobre.html` - Página HTML
- `sobre/estilos/estilo.css` - Estilos CSS
- `sobre/imagens/` - Pasta para imagens (adicione a imagem da equipe aqui)

**Recursos implementados:**
- ✅ Layout responsivo (mobile first)
- ✅ Efeito hover nas novidades (borda branca)
- ✅ Efeito de escala nos links "Conheça nossa equipe" e "Trabalhe com a gente" (scale 1.1)
- ✅ Imagem da equipe com comportamento diferente em telas maiores e menores

### 2. ✅ Componente Signup
**Arquivos criados:**
- `src/client/logicas/SignupApi.js` - API de cadastro
- `src/client/components/Signup.js` - Componente React
- `src/client/components/Signup.css` - Estilos do componente

**Integração necessária:**

1. **Adicionar rota no sistema de rotas** (geralmente em `src/client/app.js` ou arquivo de rotas):

```javascript
import Signup from './components/Signup';

// Dentro do componente de rotas:
<Route path="/signup" component={Signup} />
```

2. **Funcionalidades implementadas:**
- ✅ Campos obrigatórios (login, senha, confirmação)
- ✅ Validação de URL do perfil (expressão regular)
- ✅ Cross-field validation: Login não pode ser igual à senha
- ✅ Cross-field validation: Verificação de senha com confirmação
- ✅ Mensagens de erro exibidas em lista
- ✅ Redirecionamento para /login após cadastro bem-sucedido
- ✅ Limpeza do formulário em caso de erro
- ✅ Uso da Fetch API
- ✅ Layout mobile first

### 3. ✅ Funcionalidade de Excluir Posts
**Arquivos criados:**
- `src/client/logicas/TimelineApi.js` - Método `apaga` para exclusão
- `src/client/actions/actionCreators.js` - Action creator `apaga`
- `src/client/reducers/timeline.js` - Reducer com case `APAGA`

**Integração necessária:**

1. **No componente Timeline.js**, adicionar:

```javascript
// No import:
import { apaga } from '../actions/actionCreators';

// No mapDispatchToProps (ou criar se não existir):
const mapDispatchToProps = dispatch => ({
    // ... outros mapeamentos existentes ...
    apaga: (fotoId) => dispatch(apaga(fotoId))
});

// No render, adicionar botão de excluir em cada foto:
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
```

2. **Adicionar CSS para o botão** (no CSS da Timeline):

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

**Funcionalidades implementadas:**
- ✅ Método `apaga` em TimelineApi.js usando Fetch API
- ✅ Action creator `apaga` com type 'APAGA'
- ✅ Reducer preparado para lidar com action APAGA
- ✅ Notificação ao usuário após exclusão
- ✅ Remoção do post da lista após exclusão
- ✅ Tratamento de erros (404, 403, etc.)

## Configurações da API

**Importante:** A API está configurada para rodar em `http://localhost:3030`

- **Signup:** `POST http://localhost:3030/users/signup`
- **Delete:** `DELETE http://localhost:3030/photos/:photoId`
- **Header de autenticação:** `x-access-token` (não `X-AUTH-TOKEN`)

## Checklist de Integração

- [ ] Integrar rota `/signup` no sistema de rotas
- [ ] Integrar botão de excluir no componente Timeline.js
- [ ] Adicionar CSS do botão de excluir
- [ ] Adicionar imagem da equipe em `sobre/imagens/equipe.jpg`
- [ ] Testar todas as funcionalidades

## Estrutura Final do Projeto

```
instalura-ssr/
├── sobre/
│   ├── sobre.html
│   ├── estilos/
│   │   └── estilo.css
│   └── imagens/
│       └── equipe.jpg (adicionar)
├── src/
│   └── client/
│       ├── components/
│       │   ├── Signup.js
│       │   └── Signup.css
│       ├── logicas/
│       │   ├── SignupApi.js
│       │   └── TimelineApi.js
│       ├── actions/
│       │   └── actionCreators.js
│       └── reducers/
│           └── timeline.js
└── INSTRUCOES_IMPLEMENTACAO.md
```

## Notas Importantes

1. Os arquivos foram criados seguindo a estrutura típica de projetos React com Redux
2. Se o projeto base tiver estrutura diferente, ajuste os imports e caminhos conforme necessário
3. Certifique-se de que o projeto base já tenha as dependências do Redux configuradas
4. A API deve estar rodando em `http://localhost:3030` para que as funcionalidades funcionem

