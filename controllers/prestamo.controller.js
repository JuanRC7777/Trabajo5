const prestamoService=require('../services/prestamo.service');
exports.getAll=async(req,res,next)=>{
    try{
        const prestamos= await prestamoService.getAll();
        res.json(prestamos);
    }catch(error){
        next(error);
    }
}
exports.getById=async(req,res,next)=>{
    try{
        const prestamo= await prestamoService.getById(req.params.id);
        if(!prestamo){
            const error=new Error('Préstamo no encontrado');
            error.status=404;
            throw error;
        }
        res.json(prestamo);
    }catch(error){
        next(error);
    }
}

exports.create=async(req,res,next)=>{
    try{
        const prestamo= await prestamoService.create(req.body);
        res.status(201).json(prestamo);
    }catch(error){
        next(error);
    }
}

exports.update=async(req,res,next)=>{
    try{
        const prestamo= await prestamoService.update(req.params.id,req.body);
        if(!prestamo){
            const error=new Error('Préstamo no encontrado');
            error.status=404;
            throw error;
        }
        res.json(prestamo);
    }catch(error){
        next(error);
    }
}

exports.delete=async(req,res,next)=>{
    try{
        const prestamo= await prestamoService.delete(req.params.id);
        if(!prestamo){
            const error=new Error('Préstamo no encontrado');
            error.status=404;
            throw error;
        }
        res.json(prestamo);
    }catch(error){
        next(error);
    }
}

exports.devolucion=async(req,res,next)=>{
    try{
        const prestamo= await prestamoService.devolucion(req.params.id);
        res.status(200).json(prestamo);
    }catch(error){
        next(error);
    }
}
