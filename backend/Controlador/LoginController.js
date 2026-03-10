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
            // Aquí puedes manejar sesiones si instalas express-session
            // Por ahora, simulamos la respuesta de éxito

            let redirect_url = user.usu_nameuser === 'admin123'
                ? '../Vista/admin.html'
                : '../Vista/index.html';

            res.json({
                success: true,
                message: '¡Bienvenido a LA CASACA!',
                redirect_url: redirect_url
            });
        } else {
            res.json({ success: false, message: 'Usuario o contraseña incorrectos' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { handleLogin };