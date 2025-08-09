import passport from 'passport';
import local from 'passport-local';
import jwt from 'passport-jwt';
import { sessionDAO } from '../dao/sessionDAO.js';
import bcrypt from 'bcrypt';
import { cartModel } from "../dao/models/cartModel.js";

const LocalStrategy = local.Strategy;
const JWTStrategy = jwt.Strategy;
const ExtractJWT = jwt.ExtractJwt;

const sessionService = new sessionDAO();

export const iniciarPassport = () => {

    passport.use(
        "register",
        new LocalStrategy(
            { passReqToCallback: true, usernameField: "email", session: false },
            async (req, email, password, done) => {
                try {
                    const { first_name, last_name, age, role } = req.body;

                    const existeUsuario = await sessionService.getUserByEmail(email);
                    if (existeUsuario) {
                        return done(new Error("El usuario ya existe"), false);
                    }

                    const nuevoCarrito = await cartModel.create({ products: [] });
                    const hashedPassword = bcrypt.hashSync(password, 10);
                    const nuevoUsuario = await sessionService.createUser({
                        first_name,
                        last_name,
                        email,
                        age,
                        password: hashedPassword,
                        cart: nuevoCarrito._id,
                        role: role || "user"
                    });

                    return done(null, nuevoUsuario);
                } catch (error) {
                    return done(error);
                }
            }
        )
    );

    passport.use(
        "login",
        new LocalStrategy(
            { usernameField: "email", session: false },
            async (email, password, done) => {
                try {
                    const usuario = await sessionService.getUserByEmail(email);
                    if (!usuario) {
                        return done(new Error("Usuario no encontrado"), false);
                    }

                    const esValido = bcrypt.compareSync(password, usuario.password);
                    if (!esValido) {
                        return done(new Error("Contraseña incorrecta"), false);
                    }

                    return done(null, usuario);
                } catch (error) {
                    return done(error);
                }
            }
        )
    );

    passport.use(
        "current",
        new JWTStrategy(
            {
                jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken(),
                secretOrKey: "CoderCoder123"
            },
            async (jwt_payload, done) => {
                try {
                    return done(null, jwt_payload.user);
                } catch (error) {
                    return done(error, false);
                }
            }
        )
    );
};
