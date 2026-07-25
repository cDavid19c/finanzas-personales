export function validarTransaccionMiddleware(req, res, next){
    let {tipo, monto, descripcion, fecha} = req.body
    
    if (tipo !== "ingreso" && tipo !=="gasto"){
        return res.status(400).json({error: "Ingrese un tipo valido"})
    }

    monto = parseFloat(monto)
    if(monto < 1|| isNaN(monto)){
        return res.status(400).json({error: "Ingrese un valor valido"})
    }
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;
       // Verifica el formato

    if (!fecha||!regex.test(fecha)) {
        return res.status(400).json({error: "Fecha invalida"})
    }
       const [dia, mes, anio] = fecha.split("/").map(Number);

    const fechaObj = new Date(anio, mes - 1, dia);

    const esValida =
        fechaObj.getFullYear() === anio &&
        fechaObj.getMonth() === mes - 1 &&
        fechaObj.getDate() === dia;

    if (!esValida) {
        return res.status(400).json({error: "Fecha invalida"})
    }

    if(!descripcion||descripcion.trim()===""){
        return res.status(400).json({error:"Ingrese una descripcion"})
    }

    next()
}