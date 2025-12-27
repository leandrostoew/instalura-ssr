// Método para excluir uma foto
export function apaga(fotoId) {
    const token = localStorage.getItem('auth-token');
    
    return fetch(`http://localhost:3030/photos/${fotoId}`, {
        method: 'DELETE',
        headers: {
            'x-access-token': token || ''
        }
    })
    .then(response => {
        if (response.status === 200) {
            return Promise.resolve();
        }
        if (response.status === 404) {
            return response.json().then(err => {
                throw new Error(err.message || 'Foto não existe!');
            });
        }
        if (response.status === 403) {
            return response.json().then(err => {
                throw new Error(err.message || 'Sem autorização para a operação!');
            });
        }
        if (!response.ok) {
            throw new Error('Erro ao excluir foto');
        }
        return response;
    });
}

