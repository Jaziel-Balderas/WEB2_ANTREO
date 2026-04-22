const UserModel = require('../Modelo/UserModel');

const getUser = async (req, res, db) => {
    try {
        const { username } = req.params;
        const userModel = new UserModel(db);
        const user = await userModel.userInfo(username);
        if (user) {
            return res.json({ success: true, user });
        }
        return res.json({ success: false, message: 'Usuario no encontrado' });
    } catch (error) {
        console.error('Error al obtener el usuario:', error.message);
        res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

module.exports = { getUser };