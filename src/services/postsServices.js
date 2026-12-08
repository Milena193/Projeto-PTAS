import { ObjectId } from 'mongodb';
import * as model from '../models/posts.model.js';
import * as usuariosModel from '../models/usuarios.model.js';
import * as categoriasModel from '../models/categorias.model.js';

export async function listar(){
    return await  model.buscarTodas();
};
export async function listarPorId(id) {
    return await model.buscarPorId(id);
}

export async function criar({
        titulo,
        conteudo,
        dataCriacao,
        status,
        autorId,
        categoriaId
    }){
    try{
        if(!titulo || !conteudo || !dataCriacao || !status || !autorId || !categoriaId){
            throw new Error('Os campos são obrigatórios.') 
    }
     if (!['rascunho', 'publicado'].includes(status)) {
           throw new Error('Status inválido') 
    }
    }
    catch (error) {
      return { error: error.message }
   }
    const autor= await usuariosModel.buscarPorId(autorId);
    
    try{
        if (!autor) {
        throw new Error( 'Autor não encontrado')
        }
    
        if (autor.perfil !== 'autor') {
            throw new Error('Apenas autores podem criar posts')
     }
    }
     catch (error) {
          return { error: error.message }
       }

    const categoria = await categoriasModel.buscarPorId(categoriaId);
    try{
         if (!categoria) {
        throw new Error('Categoria não encontrada.')
    }
    }
    catch (error) {
          return { error: error.message }
       }
   
    const novoPost={ 
        titulo,
        conteudo,
        dataCriacao,
        status,
        autorId: new ObjectId(autorId),
        categoriaId: new ObjectId(categoriaId)
    };
    const idInserido = await model.inserir(novoPost);
    return{
        _id: idInserido,
        ...novoPost
    };

}
export async function editar(id, dados) {
    const {
        titulo,
        conteudo,
        dataCriacao,
        status,
        autorId,
        categoriaId
    } = dados;

    if (!titulo || !conteudo || !dataCriacao || !status || !autorId || !categoriaId) {
        throw new Error('Os campos são obrigatórios.');
    }

    if (!['rascunho', 'publicado'].includes(status)) {
        throw new Error('Status inválido.');
    }

    if (!ObjectId.isValid(autorId) || !ObjectId.isValid(categoriaId)) {
        throw new Error('ID de autor ou categoria inválido.');
    }

    const autor = await usuariosModel.buscarPorId(autorId);

    if (!autor) {
        throw new Error('Autor não encontrado.');
    }

    if (autor.perfil !== 'autor') {
        throw new Error('Apenas autores podem criar posts.');
    }

    const categoria = await categoriasModel.buscarPorId(categoriaId);

    if (!categoria) {
        throw new Error('Categoria não encontrada.');
    }

    const atualizado = await model.atualizar(id, {
        titulo,
        conteudo,
        dataCriacao,
        status,
        autorId: new ObjectId(autorId),
        categoriaId: new ObjectId(categoriaId)
    });

    if (!atualizado) {
        throw new Error('Post não encontrado.');
    }

    return await model.buscarPorId(id);
}

  export async function deletar(id) {
    const removido = await model.remover(id);

    if (!removido) {
        throw new Error('Post não encontrado.');
    }

    return { mensagem: 'Post excluído com sucesso.' };
}