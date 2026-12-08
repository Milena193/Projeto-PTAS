import * as model from '../models/usuarios.model.js'

export async function listar() {
    return await model.buscarTodas();
}
export async function listarPorId(id) {
    return await model.buscarPorId(id);
}

export async function criar({ nome, email, senha, perfil }) {
    try {
        if (!nome || !email || !senha || !perfil) {
            throw new Error('Os campos são obrigatórios')
        }
        if (!['leitor', 'autor', 'moderador'].includes(perfil)) {
            throw new Error('Perfil inválido')

        }
    }
    catch (error) {
        return { error: error.message }
    }

    const novoUsuario = {
        nome: nome,
        email: email,
        senha: senha,
        perfil: perfil
    };
    try {
          const idInserido = await model.inserir(novoUsuario);
    
          const usuarioCadastrado = {
             _id: idInserido,
             ...novoUsuario
          }
    
          return usuarioCadastrado
       } 
       catch (error) {
          return { error: error.message }
       }

}
export async function editar(id, dados) {
    const { nome, email, senha, perfil } = dados;

    if (!nome || !email || !senha || !perfil) {
        throw new Error('Os campos são obrigatórios');
    }

    if (!['leitor', 'autor', 'moderador'].includes(perfil)) {
        throw new Error('Perfil inválido');
    }

    const atualizado = await model.atualizar(id, {
        nome,
        email,
        senha,
        perfil
    });

    if (!atualizado) {
        throw new Error('Usuário não encontrado');
    }

    return await model.buscarPorId(id);
}
export async function deletar(id) {
    const removido = await model.remover(id);

    if (!removido) {
        throw new Error('Usuário não encontrado');
    }

    return {
        mensagem: 'Usuário excluído com sucesso'
    };
}



