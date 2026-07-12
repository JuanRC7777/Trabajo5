const {Usuario,Prestamo,Libro}=require('../models');

exports.getAll=async()=>{
    return await Prestamo.findAll({
        include:[
        {   model:Usuario,
            attributes:[
            "nombre","correo"
            ]
        },
        {
            model:Libro,
            attributes:["titulo"
            ]
        }
        
        ]
    }); 
}
exports.getById=async(id)=>{
    return await Prestamo.findByPk(id,{
        include:[
        {   model:Usuario,
            attributes:[
            "nombre","correo"
            ]
        },
        {
            model:Libro,
            attributes:["titulo","autor"
            ]
        }
        
        ]
    }); 
}
exports.create=async(prestamo)=>{
    const usuario=await Usuario.findByPk(prestamo.usuario_id);
    if(!usuario){
        const error=new Error("El usuario no existe");
        error.status=400;
        throw error;
    }
    const libro =await Libro.findByPk(prestamo.libro_id);
    if(!libro){
        const error=new Error("El libro no existe");
        error.status=400;
        throw error;
    }

    if(await libroPrestado(prestamo.libro_id)){
        const error=new Error("El libro está prestado");
        error.status=400;
        throw error;
    }
    return await Prestamo.create({
        usuario_id:prestamo.usuario_id,
        libro_id:prestamo.libro_id,
        fecha_prestamo:new Date()
    });
}

exports.update=async(id,datosPrestamo)=>{
    const prestamo=await Prestamo.findByPk(id);
    if(!prestamo){
        return null;
    }
    if(datosPrestamo.usuario_id!==undefined){
        const usuario=await Usuario.findByPk(datosPrestamo.usuario_id);
        if(!usuario){
            const error=new Error("El usuario no existe");
            error.status=400;
            throw error;
        }
        prestamo.usuario_id=datosPrestamo.usuario_id;
    }
    if(datosPrestamo.libro_id!==undefined){
        const libro=await Libro.findByPk(datosPrestamo.libro_id);
        if(!libro){
            const error=new Error("El libro no existe");
            error.status=400;
            throw error;
        }
        prestamo.libro_id=datosPrestamo.libro_id;
    }
    if(datosPrestamo.fecha_prestamo!==undefined){
        prestamo.fecha_prestamo=datosPrestamo.fecha_prestamo;
    }
    if(datosPrestamo.fecha_devolucion!==undefined){
        prestamo.fecha_devolucion=datosPrestamo.fecha_devolucion;
    }
    await prestamo.save();
    return prestamo;
}

exports.delete=async(id)=>{
    const prestamo=await Prestamo.findByPk(id);
    if(!prestamo){
        return null;
    }
    await prestamo.destroy();
    return prestamo;
}

exports.devolucion= async(id)=>{
    const prestamo=await Prestamo.findByPk(id);
    if(!prestamo){
        const error=new Error("El préstamo no existe");
        error.status=404;
        throw error;
    }
    if(prestamo.fecha_devolucion){
        const error=new Error("El préstamo ya fue devuelto");
        error.status=400;
        throw error;
    }
    return await devolver(prestamo);

}



async function libroPrestado(idLibro){
    const prestamo = await Prestamo.findOne({
        where:{
            libro_id:idLibro,
            fecha_devolucion:null
        }

    });
    return prestamo !==null;
}
async function devolver(prestamo){
   
    prestamo.fecha_devolucion= new Date();
    await prestamo.save();
    return prestamo;
}