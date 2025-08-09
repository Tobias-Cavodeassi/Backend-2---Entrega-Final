import { Router } from 'express';
import { productDBDAO } from '../dao/productDBDAO.js';
import { cartDBDAO } from '../dao/cartDBDAO.js';
export const router=Router()

const ProductService = new productDBDAO();
const CartService = new cartDBDAO(ProductService);

router.get('/',(req,res)=>{

    res.status(200).render('home')
})

router.get('/register',(req,res)=>{

    res.status(200).render('register')
})

router.get('/login',(req,res)=>{

    res.status(200).render('login')
})

router.get('/datos',(req, res)=>{

    res.status(200).render('datos')
})

router.get('/products', async (req, res) => {
    const products = await ProductService.getAllProducts(req.query);

    res.render(
        'index',
        {
            title: 'Productos',
            style: 'index.css',
            products: JSON.parse(JSON.stringify(products.docs)),
            prevLink: {
                exist: products.prevLink ? true : false,
                link: products.prevLink
            },
            nextLink: {
                exist: products.nextLink ? true : false,
                link: products.nextLink
            }
        }
    )
});

router.get('/realtimeproducts', async (req, res) => {
    const products = await ProductService.getAllProducts(req.query);
    res.render(
        'realTimeProducts',
        {
            title: 'Productos',
            style: 'index.css',
            products: JSON.parse(JSON.stringify(products.docs))
        }
    )
});

router.get('/carts/:cid', async (req, res) => {
    const response = await CartService.getProductsFromCartByID(req.params.cid);

    if (response.status === 'error') {
        return res.render(
            'notFound',
            {
                title: 'Not Found',
                style: 'index.css'
            }
        );
    }

    res.render(
        'cart',
        {
            title: 'Carrito',
            style: 'index.css',
            products: JSON.parse(JSON.stringify(response.products))
        }
    )
});