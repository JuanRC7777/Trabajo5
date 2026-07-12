
const usuarioService = require('../services/usuarios.services');

exports.getAll = async(req,res,next)=>{
    try{
        const usuarios = await usuarioService.getAll();
        res.json(usuarios);
    }catch(error){
        next(error);
    }
};

exports.getById = async(req,res,next)=>{
    try{
        const usuario = await usuarioService.getById(req.params.id);
        if(!usuario){
            const error=new Error('Usuario no encontrado');
            error.status=404;
            throw error;
        }
        res.json(usuario);
    }catch(error){
        next(error);
    }
};

exports.create = async(req,res,next)=>{
    try{
        const usuario = await usuarioService.create(req.body);
        res.status(201).json(usuario);
    }catch(error){
        next(error);
    }
};


exports.update = async (req, res, next) => {
    try {
        const id = req.params.id;
        const usuario = req.body;
        const usuarioActualizado = await usuarioService.update(id, usuario);

        if (!usuarioActualizado) {
            const error=new Error('Usuario no encontrado');
            error.status=404;
            throw error;
        }

        res.status(200).json(usuarioActualizado);

    } catch (error) {
        next(error);
    }
};

exports.delete = async (req, res, next) => {
    try {
        const usuario = await usuarioService.delete(req.params.id);
        if (!usuario) {
            const error=new Error('Usuario no encontrado');
            error.status=404;
            throw error;
        }
        res.status(200).json(usuario);
    } catch (error) {
        next(error);
    }
};
