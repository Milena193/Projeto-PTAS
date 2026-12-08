import * as service from '../services/comentariosServices.js';

export async function listar(req, res) {
    try {
        const comentarios = await service.listar();
        return res.status(200).json(comentarios);
    } catch (error) {
        return res.status(500).json({
            mensagem: error.message
        });
    }
}

export async function listarPorId(req, res) {
    try {
        const comentario = await service.listarPorId(req.params.id);

        if (!comentario) {
            return res.status(404).json({
                mensagem: 'Comentário não encontrado.'
            });
        }

        return res.status(200).json(comentario);
    } catch (error) {
        return res.status(500).json({
            mensagem: error.message
        });
    }
}

export async function criar(req, res) {
    try {
        const comentario = await service.criar(req.body);
        return res.status(201).json(comentario);
    } catch (error) {
        return res.status(400).json({
            mensagem: error.message
        });
    }
}

export async function editar(req, res) {
    try {
        const comentario = await service.editar(req.params.id, req.body);
        return res.status(200).json(comentario);
    } catch (error) {
        const status = error.message === 'Comentário não encontrado.'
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
        const status = error.message === 'Comentário não encontrado.'
            ? 404 : 400;

        return res.status(status).json({
            mensagem: error.message
        });
    }
}