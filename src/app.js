import express from 'express';
import handlebars from 'express-handlebars';
import {Server} from 'socket.io';

import productRouter from './routes/productRouter.js';
import cartRouter from './routes/cartRouter.js';
import { router as viewsRouter} from './routes/viewsRouter.js';
import { router as sessionsRouter } from './routes/sessions.router.js';
import { router as clientsRouter } from './routes/clients.router.js';
import { logger } from './middlewares/logger.js';
import __dirname from './utils/constantsUtil.js';
import websocket from './websocket.js';
import { connDB } from './config/db.js';
import { config } from './config/config.js';
import passport from 'passport';
import { iniciarPassport } from './config/passport.config.js';

const PORT = config.PORT
const app = express();

//Handlebars Config
app.engine('handlebars', handlebars.engine());
app.set('views', __dirname + '/../views');
app.set('view engine', 'handlebars');

//Middlewares
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));
app.use(logger)

iniciarPassport()
app.use(passport.initialize())

//Routers
app.use('/api/products', productRouter);
app.use('/api/carts', cartRouter);
app.use('/', viewsRouter);
app.use('/api/sessions', sessionsRouter)
app.use('/api/clients', clientsRouter)

app.get('/error', (req, res)=>{
    res.setHeader('Content-Type','application/json');
    return res.status(401).json({error:`Error al autenticar`})
})

const httpServer = app.listen(PORT, () => {
    console.log(`Server corriendo en http://localhost:${PORT}`);
});

const io = new Server(httpServer);

websocket(io);

connDB(config.MONGO_URL, config.DB_NAME)