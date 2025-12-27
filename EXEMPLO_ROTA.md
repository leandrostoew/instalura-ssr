# Exemplo de Integração da Rota Signup

Este arquivo mostra como adicionar a rota `/signup` no sistema de rotas do projeto.

## Exemplo 1: Usando React Router

Se o projeto usar React Router, adicione a rota assim:

```javascript
// src/client/app.js (ou arquivo de rotas)
import React from 'react';
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import Signup from './components/Signup';
// ... outros imports

function App() {
    return (
        <BrowserRouter>
            <Switch>
                {/* ... outras rotas existentes ... */}
                <Route path="/signup" component={Signup} />
                {/* ... outras rotas ... */}
            </Switch>
        </BrowserRouter>
    );
}

export default App;
```

## Exemplo 2: Usando React Router v6

Se o projeto usar React Router v6:

```javascript
// src/client/app.js
import { Routes, Route } from 'react-router-dom';
import Signup from './components/Signup';
// ... outros imports

function App() {
    return (
        <Routes>
            {/* ... outras rotas existentes ... */}
            <Route path="/signup" element={<Signup />} />
            {/* ... outras rotas ... */}
        </Routes>
    );
}
```

## Exemplo 3: Estrutura com múltiplas rotas

Se o projeto tiver uma estrutura mais complexa:

```javascript
// src/client/routes.js (ou similar)
import Signup from './components/Signup';
// ... outros imports

export const routes = [
    // ... outras rotas ...
    {
        path: '/signup',
        component: Signup
    }
];
```

## Verificação

Após adicionar a rota, você deve conseguir acessar:
- `http://localhost:3000/signup` (ou a porta configurada no projeto)

