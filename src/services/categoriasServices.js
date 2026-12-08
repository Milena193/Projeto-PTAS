import * as model from '../models/categorias.model.js'

export async function listar() {
    return await model.buscarTodas();
}

export async function listarPorId(id) {
    return await model.buscarPorId(id);
}

export async function criar({ nome, descricao }) {
    if (!nome || !descricao) {
        throw new Error('Nome e descrição são obrigatórios.');
    }

    const novaCategoria = {
        nome,
        descricao
    };

    const idInserido = await model.inserir(novaCategoria);

    return {
        _id: idInserido,
        ...novaCategoria
    };
}

export async function editar(id, dados) {
    const { nome, descricao } = dados;

    if (!nome || !descricao) {
        throw new Error('Nome e descrição são obrigatórios.');
    }

    const atualizado = await model.atualizar(id, {
        nome,
        descricao
    });

    if (!atualizado) {
        throw new Error('Categoria não encontrada.');
    }

    return await model.buscarPorId(id);
}

export async function deletar(id) {
    const removido = await model.remover(id);

    if (!removido) {
        throw new Error('Categoria não encontrada.');
    }

    return { mensagem: 'Categoria excluída com sucesso.' };
}