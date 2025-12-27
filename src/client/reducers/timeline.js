// Reducer para gerenciar o estado da timeline
export function timeline(state = { fotos: [] }, action) {
    switch(action.type) {
        case 'LISTAGEM':
            return { ...state, fotos: action.fotos };
        case 'COMENTARIO':
            return {
                ...state,
                fotos: state.fotos.map(foto => 
                    foto.id === action.fotoId 
                        ? { ...foto, comentarios: foto.comentarios.concat(action.novoComentario) }
                        : foto
                )
            };
        case 'LIKE':
            return {
                ...state,
                fotos: state.fotos.map(foto => 
                    foto.id === action.fotoId 
                        ? { ...foto, likeada: !foto.likeada, likers: foto.likers.concat(action.liker) }
                        : foto
                )
            };
        case 'APAGA':
            return {
                ...state,
                fotos: state.fotos.filter(foto => foto.id !== action.fotoId)
            };
        default:
            return state;
    }
}

