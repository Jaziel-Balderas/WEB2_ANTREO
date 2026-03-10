const bcrypt = require('bcrypt');
const UserModel = require('../Modelo/UserModel');

const registerUser = async (req, res, db) => {
    try {
        const data = req.body; // Node ya trae el JSON decodificado
        const userModel = new UserModel(db);

        // 1. Verificar si existe
        const exists = await userModel.userSearch(data.usu_mail, data.usu_nameuser);

        if (exists) {
            if (exists.usu_nameuser === data.usu_nameuser) {
                return res.json({ success: false, message: 'El nombre de usuario ya está en uso' });
            }
            if (exists.usu_mail === data.usu_mail) {
                return res.json({ success: false, message: 'El correo electrónico ya está registrado' });
            }
        }

        // 2. Encriptar contraseña (BCRYPT)
        const saltRounds = 10;
        data.usu_pass = await bcrypt.hash(data.usu_pass, saltRounds);

        // 3. Guardar
        const result = await userModel.save(data);

        if (result.insertedId) {
            res.json({
                success: true,
                message: 'Registro exitoso',
                redirect_url: 'sign-In.html'
            });
        } else {
            res.json({ success: false, message: 'Error al guardar en la base de datos' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { registerUser };