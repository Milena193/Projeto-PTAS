import { ObjectId } from 'mongodb';
import * as model from '../models/comentarios.model.js';
import * as usuariosModel from '../models/usuarios.model.js';
import * as postsModel from '../models/posts.model.js';

export async function listar() {
    return await model.buscarTodas();
}

export async function listarPorId(id) {
    return await model.buscarPorId(id);
}

export async function criar({
    texto,
    data,
    usuarioId,
    postId
}) {
    if (!texto || !data || !usuarioId || !postId) {
        throw new Error('Os campos são obrigatórios.');
    }

    if (!ObjectId.isValid(usuarioId) || !ObjectId.isValid(postId)) {
        throw new Error('ID de usuário ou publicação inválido.');
    }

    const usuario = await usuariosModel.buscarPorId(usuarioId);

    if (!usuario) {
        throw new Error('Usuário não encontrado.');
    }

    const post = await postsModel.buscarPorId(postId);

    if (!post) {
        throw new Error('Publicação não encontrada.');
    }

    const novoComentario = {
        texto,
        data,
        usuarioId: new ObjectId(usuarioId),
        postId: new ObjectId(postId)
    };

    const idInserido = await model.inserir(novoComentario);

    return {
        _id: idInserido,
        ...novoComentario
    };
}

export async function editar(id, dados) {
    const { texto, data } = dados;

    if (!texto || !data) {
        throw new Error('Texto e data são obrigatórios.');
    }

    const atualizado = await model.atualizar(id, {
        texto,
        data
    });

    if (!atualizado) {
        throw new Error('Comentário não encontrado.');
    }

    return await model.buscarPorId(id);
}

export async function deletar(id) {
    const removido = await model.remover(id);

    if (!removido) {
        throw new Error('Comentário não encontrado.');
    }

    return {
        mensagem: 'Comentário excluído com sucesso.'
    };
}