const bcrypt = require('bcrypt');
const UserModel = require('../Modelo/UserModel');

const handleLogin = async (req, res, db) => {
    try {
        const { user_input, password } = req.body;

        if (!user_input || !password) {
            return res.json({ success: false, message: 'Por favor, completa todos los campos' });
        }

        const userModel = new UserModel(db);
        const user = await userModel.userSearch(user_input, user_input);

        if (user && await bcrypt.compare(password, user.usu_pass)) {
            return res.json({
                success: true,
                message: '¡Bienvenido a LA CASACA!',
                user: {
                    id: user._id,
                    username: user.usu_nameuser,
                    email: user.usu_mail,
                    role: user.role || 'user',
                    photo: user.usu_photo || null
                }
            });
        }

        return res.json({ success: false, message: 'Usuario o contraseña incorrectos' });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

module.exports = { handleLogin };