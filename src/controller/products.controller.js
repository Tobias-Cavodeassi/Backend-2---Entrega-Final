import { productDBDAO } from "../dao/productDBDAO.js";
const ProductService = new productDBDAO();

export const getAllProducts = async (req, res) => {
    const result = await ProductService.getAllProducts(req.query);
    res.send({status: 'success', payload: result});
}

export const getProductByID = async (req, res) => {
    try {
        const result = await ProductService.getProductByID(req.params.pid);
        res.send({status: 'success', payload: result});
    } catch (error) {
        res.status(400).send({status: 'error', message: error.message});
    }
}

export const createProduct = async (req, res) => {
    if (req.files) {
        req.body.thumbnails = [];
        req.files.forEach((file) => {
            req.body.thumbnails.push(file.path);
        });
    }
    try {
        const result = await ProductService.createProduct(req.body);
        res.send({status: 'success', payload: result, message: "Producto creado con éxito!!"});
    } catch (error) {
        res.status(400).send({status: 'error', message: error.message});
    }
}

export const updateProduct = async (req, res) => {
    if (req.files) {
        req.body.thumbnails = [];
        req.files.forEach((file) => {
            req.body.thumbnails.push(file.filename);
        });
    }
    try {
        const result = await ProductService.updateProduct(req.params.pid, req.body);
        res.send({status: 'success', payload: result, message: "Producto actualizado con éxito!!"});
    } catch (error) {
        res.status(400).send({status: 'error', message: error.message});
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const result = await ProductService.deleteProduct(req.params.pid);
        res.send({status: 'success', payload: result, message: "Producto borrado con éxito!!"});
    } catch (error) {
        res.status(400).send({status: 'error', message: error.message});
    }
}