import * as service from '../services/postsServices.js';

export async function listar(req, res) {
    try {
        const posts = await service.listar();
        return res.status(200).json(posts);
    } catch (error) {
        return res.status(500).json({
            mensagem: error.message
        });
    }
}

export async function listarPorId(req, res) {
    try {
        const post = await service.listarPorId(req.params.id);

        if (!post) {
            return res.status(404).json({
                mensagem: 'Publicação não encontrada'
            });
        }

        return res.status(200).json(post);

    } catch (error) {
        return res.status(500).json({
            mensagem: error.message
        });
    }
}

export async function criar(req, res) {
    try {
        const post = await service.criar(req.body);
        return res.status(201).json(post);

    } catch (error) {
        return res.status(400).json({
            mensagem: error.message
        });
    }
}

export async function editar(req, res) {
    try {
        const post = await service.editar(req.params.id, req.body);

        return res.status(200).json(post);

    } catch (error) {
        const status = error.message === 'Post não encontrado.'
            ? 404 : 400;

        return res.status(status).json({
            mensagem: error.message
        });
    }
}

export async function deletar(req, res) {
    try {
        const resultado = await service.deletar(req.params.id);

        return res.status(200).json(resultado);
    } catch (error) {
        const status = error.message === 'Post não encontrado.' ? 404 : 400;

        return res.status(status).json({
            mensagem: error.message
        });
    }
}