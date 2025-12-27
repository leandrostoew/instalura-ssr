export function signup(dados) {
    return fetch('http://localhost:3030/users/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            userName: dados.login,
            password: dados.senha,
            userProfilePhotoUrl: dados.urlPerfil
        })
    })
    .then(response => {
        if (response.status === 204) {
            return Promise.resolve();
        }
        if (!response.ok) {
            return response.json().then(err => {
                throw new Error(err.message || 'Erro ao cadastrar usuário');
            });
        }
        return response.json();
    });
}

