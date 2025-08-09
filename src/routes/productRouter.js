import { Router } from 'express';
import { productDBDAO } from '../dao/productDBDAO.js';
import { uploader } from '../utils/multerUtil.js';
import { currentToken } from '../middlewares/jwt.js';
import { auth } from '../middlewares/auth.js';
import { createProduct, deleteProduct, getAllProducts, getProductByID, updateProduct } from '../controller/products.controller.js';

const router = Router();
const ProductService = new productDBDAO();

router.get('/', getAllProducts);

router.get('/:pid', getProductByID);

router.post('/', currentToken, auth(["admin"]), uploader.array('thumbnails', 3), createProduct);

router.put('/:pid', currentToken, auth(["admin"]), uploader.array('thumbnails', 3), updateProduct);

router.delete('/:pid', currentToken, auth(["admin"]), deleteProduct);

export default router;