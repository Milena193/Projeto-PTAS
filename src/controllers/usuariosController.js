import * as service from '../services/usuariosService.js'

export async function listar(req, res) {
    const usuarios = await service.listar();
    res.json(usuarios);
}

    export async function listarPorId(req, res) {
    try {
        const usuario = await service.listarPorId(req.params.id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            });
        }

        res.status(200).json(usuario);

    } catch (erro) {
        res.status(500).json({
            mensagem: erro.message
        });
    }
}

export async function criar(req, res) {
    try{
    const usuario = await service.criar(req.body);
    res.status(201).json(usuario);
    }
    catch (error) {
      return { error: error.message }
   }

}
export async function editar(req, res) {
    console.log('Chegou no controller');
    try {
        const id = req.params.id;

        const usuario = await service.editar(id, req.body);

        res.status(200).json(usuario);

    } catch (error) {
        const status = error.message === 'Usuário não encontrado'
            ? 404
            : 400;

        res.status(status).json({
            mensagem: error.message
        });
    }
}

export async function deletar(req, res) {
    try {
        const id = req.params.id;

        const resultado = await service.deletar(id);

        res.status(200).json(resultado);

    } catch (error) {
        const status = error.message === 'Usuário não encontrado'
            ? 404
            : 400;

        res.status(status).json({
            mensagem: error.message
        });
    }
}
        