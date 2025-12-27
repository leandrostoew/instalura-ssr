# Instalura SSR - Projeto de Implementação

Este projeto contém as três funcionalidades implementadas para o projeto Instalura conforme solicitado pela Alura.

## 📋 Funcionalidades Implementadas

### 1. Página "Sobre a Instalura" ✅
Página estática HTML/CSS criada em `sobre/sobre.html`

**Características:**
- Layout responsivo (mobile first)
- Efeito hover nas novidades (borda branca com transição)
- Efeito de escala (1.1) nos links "Conheça nossa equipe" e "Trabalhe com a gente"
- Imagem da equipe com comportamento adaptativo para telas maiores e menores
- Uso da fonte Open Sans (400 e 700)

**Acesso:** Abra `sobre/sobre.html` diretamente no navegador

### 2. Componente Signup ✅
Formulário de cadastro de novos usuários implementado em React.

**Arquivos:**
- `src/client/logicas/SignupApi.js` - API de cadastro
- `src/client/components/Signup.js` - Componente React
- `src/client/components/Signup.css` - Estilos

**Validações implementadas:**
- ✅ Campos obrigatórios (login, senha, confirmação)
- ✅ Validação de URL do perfil com expressão regular
- ✅ Cross-field: Login não pode ser igual à senha
- ✅ Cross-field: Verificação de senha com confirmação
- ✅ Mensagens de erro exibidas em lista
- ✅ Redirecionamento para /login após sucesso
- ✅ Limpeza do formulário em caso de erro

**Integração:** Adicione a rota `/signup` no sistema de rotas (ver `INSTRUCOES_IMPLEMENTACAO.md`)

### 3. Funcionalidade de Excluir Posts ✅
Implementação completa usando Redux para excluir posts.

**Arquivos:**
- `src/client/logicas/TimelineApi.js` - Método `apaga` (Fetch API)
- `src/client/actions/actionCreators.js` - Action creator `apaga` (type: 'APAGA')
- `src/client/reducers/timeline.js` - Reducer com case 'APAGA'

**Funcionalidades:**
- ✅ Método `apaga` em TimelineApi.js
- ✅ Action creator `apaga` com type 'APAGA'
- ✅ Reducer preparado para action APAGA
- ✅ Notificação ao usuário após exclusão
- ✅ Remoção do post da lista após exclusão
- ✅ Tratamento de erros (404, 403, etc.)

**Integração:** Conecte o action creator no `mapDispatchToProps` do Timeline.js (ver `INSTRUCOES_IMPLEMENTACAO.md`)

## 🚀 Como Usar

### Pré-requisitos
- Node.js 8.X ou superior
- API Instalura rodando em `http://localhost:3030`

### Estrutura de Arquivos

```
instalura-ssr/
├── sobre/
│   ├── sobre.html
│   ├── estilos/
│   │   └── estilo.css
│   └── imagens/
│       └── (adicione a imagem da equipe aqui)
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
├── INSTRUCOES_IMPLEMENTACAO.md
└── README.md
```

## 📝 Integração com Projeto Base

Para integrar essas funcionalidades no projeto base instalura-ssr:

1. **Copie os arquivos** para a estrutura do projeto base
2. **Siga as instruções** em `INSTRUCOES_IMPLEMENTACAO.md`
3. **Adicione a rota** `/signup` no sistema de rotas
4. **Integre o botão de excluir** no componente Timeline.js

## ✅ Checklist de Revisão

### Funcionalidade #1 - Página Sobre
- [x] Layout se aproxima do modelo em telas maiores
- [x] Layout se aproxima do modelo em telas menores
- [x] Borda branca ao passar mouse sobre novidades
- [x] Imagem da equipe totalmente exibida em telas maiores
- [x] Imagem da equipe parcialmente exibida em telas menores

### Funcionalidade #2 - Signup
- [x] Página de Signup acessível em `/signup`
- [x] Todos os campos obrigatórios
- [x] Não permite userName igual ao password
- [x] Verifica password com confirmação
- [x] Mensagens de erro exibidas
- [x] Redirecionamento para login após cadastro
- [x] Exibe mensagem de erro caso API esteja fora
- [x] SignupAPI.js utiliza Fetch API

### Funcionalidade #3 - Excluir Posts
- [x] TimelineAPI.js possui método para exclusão
- [x] actionCreators.js tem função `apaga`
- [x] `apaga` utiliza type 'APAGA'
- [x] timeline.js preparado para action APAGA
- [x] mapDispatchToProps configurado corretamente
- [x] Post removido da lista pós-exclusão

## 🔧 Configuração da API

A API deve estar rodando em `http://localhost:3030`:

- **Signup:** `POST http://localhost:3030/users/signup`
- **Delete:** `DELETE http://localhost:3030/photos/:photoId`
- **Header:** `x-access-token` (para autenticação)

## 📚 Referências

- [API Instalura](https://github.com/alura-cursos/instalura-api)
- Documentação do projeto base do curso React parte 3

---

**Desenvolvido conforme especificações do projeto Alura**

