import * as service from '../services/categoriasServices.js'

export async function listar(req, res) {
    try {
        const categorias = await service.listar();
        return res.status(200).json(categorias);
    } catch (error) {
        return res.status(500).json({
            mensagem: error.message
        });
    }
}

export async function listarPorId(req, res) {
    try {
        const categoria = await service.listarPorId(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                mensagem: 'Categoria não encontrada'
            });
        }

        return res.status(200).json(categoria);

    } catch (error) {
        return res.status(500).json({
            mensagem: error.message
        });
    }
}

export async function criar(req, res) {
    try {
        const categoria = await service.criar(req.body);
        return res.status(201).json(categoria);

    } catch (error) {
        return res.status(400).json({
            mensagem: error.message
        });
    }
}

export async function editar(req, res) {
    try {
        const categoria = await service.editar(req.params.id, req.body);

        return res.status(200).json(categoria);

    } catch (error) {
        const status = error.message === 'Categoria não encontrada.'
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
        const status = error.message === 'Categoria não encontrada.'
            ? 404 : 400;

        return res.status(status).json({
            mensagem: error.message
        });
    }
}