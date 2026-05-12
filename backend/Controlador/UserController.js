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
const updateUser = async (req, res, db) => {
    const { username } = req.params;
    const { usu_nameuser, usu_mail, usu_photo, usu_shipping_address } = req.body;

    try {
        // 1. Armamos los datos a actualizar dinámicamente
        // Ahora actualizamos siempre los campos enviados, incluso si están vacíos
        const updateFields = {};
        if (req.body.hasOwnProperty('usu_nameuser')) updateFields.usu_nameuser = usu_nameuser;
        if (req.body.hasOwnProperty('usu_mail')) updateFields.usu_mail = usu_mail;
        if (req.body.hasOwnProperty('usu_shipping_address')) updateFields.usu_shipping_address = usu_shipping_address;
        if (req.body.hasOwnProperty('usu_photo')) updateFields.usu_photo = usu_photo;

        // Esto fuerza a que siempre haya un cambio registrado
        updateFields.last_update = new Date();

        console.log('updateFields', updateFields);

        const result = await db.collection('users').updateOne(
            { usu_nameuser: username },
            { $set: updateFields }
        );

        console.log('result', result);

        if (result.matchedCount === 0) {
            // No encontró el nombre
            return res.json({ success: false, message: "No se encontró el usuario (Revisa la colección)" });
        }

        if (result.modifiedCount > 0) {
            // Lo encontró y lo cambió
            return res.json({ success: true, message: "¡Perfil actualizado con éxito!" });
        } else {
            // Lo encontró pero los datos eran idénticos
            return res.json({ success: false, message: "No se realizaron cambios (los datos son iguales)" });
        }

    } catch (error) {
        console.error("Error al actualizar:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

const changePassword = async (req, res, db) => {
    const { username } = req.params;
    const { currentPassword, newPassword } = req.body;
    const bcrypt = require('bcrypt');

    try {
        // Obtener el usuario
        const user = await db.collection('users').findOne({ usu_nameuser: username });

        if (!user) {
            return res.json({ success: false, message: "Usuario no encontrado" });
        }

        // Verificar contraseña actual
        const isPasswordValid = await bcrypt.compare(currentPassword, user.usu_pass);
        if (!isPasswordValid) {
            return res.json({ success: false, message: "La contraseña actual es incorrecta" });
        }

        // Hash la nueva contraseña
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Actualizar la contraseña
        const result = await db.collection('users').updateOne(
            { usu_nameuser: username },
            { 
                $set: {
                    usu_pass: hashedPassword,
                    last_update: new Date()
                }
            }
        );

        if (result.modifiedCount > 0) {
            return res.json({ success: true, message: "¡Contraseña actualizada con éxito!" });
        } else {
            return res.json({ success: false, message: "No se realizaron cambios" });
        }

    } catch (error) {
        console.error("Error al cambiar contraseña:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};
module.exports = { getUser, updateUser, changePassword };