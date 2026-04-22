const bcrypt = require('bcrypt');
const UserModel = require('../Modelo/UserModel');

const registerUser = async (req, res, db) => {
    try {
        const data = req.body;

        if (!data.usu_nameuser || !data.usu_mail || !data.usu_pass) {
            return res.status(400).json({ success: false, message: 'Nombre de usuario, correo y contraseña son requeridos' });
        }

        const userModel = new UserModel(db);

        const exists = await userModel.userSearch(data.usu_mail, data.usu_nameuser);
        if (exists) {
            if (exists.usu_nameuser === data.usu_nameuser) {
                return res.json({ success: false, message: 'El nombre de usuario ya está en uso' });
            }
            if (exists.usu_mail === data.usu_mail) {
                return res.json({ success: false, message: 'El correo electrónico ya está registrado' });
            }
        }

        // 2. Foto de perfil (opcional) llega como Base64 en JSON
        if (data.usu_photo && !data.usu_photo.startsWith('data:image/')) {
            return res.status(400).json({ success: false, message: 'Formato de imagen inválido' });
        }

        // 3. Encriptar contraseña
        data.usu_pass = await bcrypt.hash(data.usu_pass, 10);

        // 4. Rol por defecto
        data.role = 'user';

        // 4. Guardar
        const result = await userModel.save(data);

        if (result.insertedId) {
            return res.json({ success: true, message: 'Registro exitoso' });
        }
        return res.json({ success: false, message: 'No se pudo guardar el usuario' });
    } catch (error) {
        console.error('Error en registro:', error.message);
        res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
};

module.exports = { registerUser };