import { cartDBDAO } from "../dao/cartDBDAO.js";
import { productDBDAO } from "../dao/productDBDAO.js";
import { cartModel } from "../dao/models/cartModel.js";
import productModel from "../dao/models/productModel.js";
import { ticketModel } from "../dao/models/ticket.model.js";

const productService = new productDBDAO()
const CartService = new cartDBDAO(productService);

export const getProductsFromCartByID = async (req, res) => {
    try {
        const result = await CartService.getProductsFromCartByID(req.params.cid);
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
}

export const createCart = async (req, res) => {
    try {
        const result = await CartService.createCart();
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
}

export const addProductByID = async (req, res) => {
    try {
        const result = await CartService.addProductByID(req.params.cid, req.params.pid)
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        console.log(error)
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
}

export const deleteProductByID = async (req, res) => {
    try {
        const result = await CartService.deleteProductByID(req.params.cid, req.params.pid)
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
}

export const updateAllProducts = async (req, res) => {
    try {
        const result = await CartService.updateAllProducts(req.params.cid, req.body.products)
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
}

export const updateProductByID = async (req, res) => {
    try {
        const result = await CartService.updateProductByID(req.params.cid, req.params.pid, req.body.quantity)
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
}

export const deleteAllProducts = async (req, res) => {
    try {
        const result = await CartService.deleteAllProducts(req.params.cid)
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
}

export const purchaseCart = async (req, res) => {
    try {
        const { cid } = req.params;

        const cart = await cartModel.findById(cid).populate("products.product");
        if (!cart) {
            return res.status(404).json({ error: "Carrito no encontrado" });
        }

        if (!cart.products.length) {
            return res.status(400).json({ error: "El carrito está vacío" });
        }

        let totalAmount = 0;
        let purchasedProducts = [];

        for (const item of cart.products) {
            const product = await productModel.findById(item.product._id);

            if (!product) {
                return res.status(404).json({ error: `Producto con ID ${item.product._id} no encontrado` });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({ error: `No hay stock suficiente para el producto ${product.title}` });
            }

            product.stock -= item.quantity;
            await product.save();

            totalAmount += product.price * item.quantity;

            purchasedProducts.push({
                title: product.title,
                quantity: item.quantity
            });
        }

        const ticket = await ticketModel.create({
            code: Date.now().toString(),
            purchase_datetime: new Date(),
            // purchaser: req.user.email,
            products: purchasedProducts,
            amount: totalAmount
        });

        cart.products = [];
        await cart.save();

        res.status(200).json({
            message: "Compra realizada con éxito",
            ticket
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};