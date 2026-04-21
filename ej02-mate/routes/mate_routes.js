import {Router} from "express"
import OperacionesMatematicas from "../clase/OperacionesMatematicas.js"

const router = Router();
const operaciones = new OperacionesMatematicas();

// Función de validación
function validarParametros(num1, num2 = null) {
    if (num1 === "" || (num2 !== null && num2 === "")) {
        throw new Error("No se aceptan cadenas vacías")
    }
    if (isNaN(num1) || (num2 !== null && isNaN(num2))) {
        throw new Error("Solo se aceptan números")
    }
}

// Ruta sumar
router.get("/sumar/:num1/:num2", (req, res) => {
    try {
        validarParametros(req.params.num1, req.params.num2)
        const num1 = Number(req.params.num1)
        const num2 = Number(req.params.num2)
        const respuesta = operaciones.sumar(num1, num2)
        res.json({ tipo: "suma", num1, num2, resultado: respuesta })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

// Ruta restar
router.get("/restar/:num1/:num2", (req, res) => {
    try {
        validarParametros(req.params.num1, req.params.num2)
        const num1 = Number(req.params.num1)
        const num2 = Number(req.params.num2)
        const respuesta = operaciones.restar(num1, num2)
        res.json({ tipo: "resta", num1, num2, resultado: respuesta })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

// Ruta multiplicar
router.get("/multiplicar/:num1/:num2", (req, res) => {
    try {
        validarParametros(req.params.num1, req.params.num2)
        const num1 = Number(req.params.num1)
        const num2 = Number(req.params.num2)
        const respuesta = operaciones.multiplicar(num1, num2)
        res.json({ tipo: "multiplicacion", num1, num2, resultado: respuesta })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

// Ruta dividir
router.get("/dividir/:num1/:num2", (req, res) => {
    try {
        validarParametros(req.params.num1, req.params.num2)
        const num1 = Number(req.params.num1)
        const num2 = Number(req.params.num2)
        const respuesta = operaciones.dividir(num1, num2)
        res.json({ tipo: "division", num1, num2, resultado: respuesta })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

// Ruta raíz cuadrada (solo un parámetro)
router.get("/raiz/:num1", (req, res) => {
    try {
        validarParametros(req.params.num1)
        const num1 = Number(req.params.num1)
        const respuesta = operaciones.raizCuadrada(num1)
        res.json({ tipo: "raiz cuadrada", num1, resultado: respuesta })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

export default router