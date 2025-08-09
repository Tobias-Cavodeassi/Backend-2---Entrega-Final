import { Router } from 'express';
import passport from 'passport';
import { authError, getCurrentUser, loginUser, logoutUser, registerUser } from '../controller/sessions.controller.js';
import { currentToken } from '../middlewares/jwt.js';
import UsersDTO from '../dto/UsersDTO.js';

export const router = Router();

router.post("/register",
    passport.authenticate("register", {failWithError: true, session: false}),
    registerUser,
    (err, req, res, next) => {
        return res.status(400).json({ error: err?.message || "Error en el registro" });
    }
);

router.post("/login", 
    passport.authenticate("login", {failWithError: true, session: false}),
    loginUser,
    (err, req, res, next) => {
        return res.status(401).json({ error: err?.message || "Credenciales inválidas" });
    }
);

router.post("/logout", logoutUser);

router.get("/current", 
    passport.authenticate("current", {failureRedirect: "/api/sessions/error", session: false}),
    currentToken,
    (req, res) => {
        const usuarioLogueado = new UsersDTO(req.user);
        res.json(usuarioLogueado);
    },
    getCurrentUser
);

router.get("/error", authError);