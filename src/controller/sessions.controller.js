import jwt from 'jsonwebtoken'

export const registerUser = (req, res) => {
    return res.status(201).json({
        message: `Registro exitoso para ${req.user.first_name}!!`,
        nuevoUsuario: req.user
    });
};

export const loginUser = (req, res) => {
    const usuario = req.user;
    const token = jwt.sign(
        {
            user: {
                id: usuario._id,
                first_name: usuario.first_name,
                last_name: usuario.last_name,
                email: usuario.email,
                role: usuario.role
            }
        },
        "CoderCoder123",
        { expiresIn: "1h" }
    );

    return res.status(200).json({
        message: `Login exitoso para ${usuario.first_name}!!`,
        usuarioLogueado: usuario,
        token
    });
};

export const logoutUser = (req, res) => {
    // res.clearCookie("cookieToken");
    return res.status(200).json({ message: "Logout exitoso!!" });
};

export const getCurrentUser = (req, res) => {
    // res.setHeader('Content-Type', 'application/json');
    return res.status(200).json({
        status: "success",
        message: "Usuario autenticado correctamente",
        usuario: req.user
    });
};

export const authError = (req, res) => {
    return res.status(401).json({ error: `Unauthorized - credenciales inválidas` });
};