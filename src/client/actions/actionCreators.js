// Action creator para excluir uma foto
import { apaga as apagaApi } from '../logicas/TimelineApi';

export function apaga(fotoId) {
    return dispatch => {
        apagaApi(fotoId)
            .then(() => {
                dispatch({ type: 'APAGA', fotoId });
                // Notificar usuário
                alert('Foto excluída com sucesso!');
            })
            .catch(error => {
                console.error('Erro ao excluir foto:', error);
                alert(error.message || 'Erro ao excluir foto. Tente novamente.');
            });
    };
}

