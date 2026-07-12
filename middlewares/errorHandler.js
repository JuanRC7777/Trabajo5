module.exports = (err, req, res, next) => {
    console.error(err);

    let status = err.status || 500;
    if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
        status = 400;
    }

    res.status(status).json({
        mensaje: "Ha ocurrido un error.",
        detalle: err.message
    });
};
