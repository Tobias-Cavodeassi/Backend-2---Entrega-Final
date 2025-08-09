import { Router } from 'express';
import { productDBDAO } from '../dao/productDBDAO.js';
import { cartDBDAO } from '../dao/cartDBDAO.js';
import { addProductByID, createCart, deleteAllProducts, deleteProductByID, getProductsFromCartByID, updateAllProducts, updateProductByID } from '../controller/carts.controller.js';
import { purchaseCart } from '../controller/carts.controller.js';
// import { currentToken } from '../middlewares/jwt.js';

const router = Router();
const ProductService = new productDBDAO();
const CartService = new cartDBDAO(ProductService);

router.get('/:cid', getProductsFromCartByID);

router.post('/', createCart);

router.post('/:cid/products/:pid', addProductByID);

router.delete('/:cid/products/:pid', deleteProductByID);

router.put('/:cid', updateAllProducts);

router.put('/:cid/products/:pid', updateProductByID);

router.delete('/:cid', deleteAllProducts);

router.post("/:cid/purchase", purchaseCart);

export default router;