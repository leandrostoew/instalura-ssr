# Comandos Git para Subir o Projeto

## 1. Criar o repositório no GitHub/GitLab/Bitbucket

1. Acesse o GitHub (ou GitLab/Bitbucket)
2. Clique em "New repository" (ou "Novo repositório")
3. Dê um nome ao repositório (ex: `instalura-ssr`)
4. **NÃO** inicialize com README, .gitignore ou licença (já temos tudo)
5. Clique em "Create repository"

## 2. Conectar o repositório local ao remoto

Após criar o repositório, execute os seguintes comandos:

```bash
cd /home/leandro/Projetos/Alura/instalura-ssr

# Adicionar o remote (substitua USERNAME e REPO pelo seu)
git remote add origin https://github.com/USERNAME/instalura-ssr.git

# Ou se usar SSH:
# git remote add origin git@github.com:USERNAME/instalura-ssr.git

# Verificar o remote
git remote -v
```

## 3. Fazer o push

```bash
# Fazer push da branch main/master
git branch -M main
git push -u origin main

# Ou se o repositório usar 'master':
# git branch -M master
# git push -u origin master
```

## 4. Verificar

Acesse o repositório no GitHub e verifique se todos os arquivos foram enviados corretamente.

## Estrutura que será enviada

```
instalura-ssr/
├── sobre/
│   ├── sobre.html
│   ├── estilos/
│   │   └── estilo.css
│   └── imagens/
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
├── .gitignore
├── README.md
├── INSTRUCOES_IMPLEMENTACAO.md
├── EXEMPLO_ROTA.md
└── EXEMPLO_TIMELINE.md
```

## Nota

O repositório já está inicializado e com o commit inicial feito. Você só precisa:
1. Criar o repositório remoto no GitHub/GitLab
2. Adicionar o remote
3. Fazer o push

