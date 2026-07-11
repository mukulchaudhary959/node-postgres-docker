const userService = require('../services/userService');

class UserController {

    async getUser(req, res, next) {

        try {

            const id = parseInt(req.params.id);

            const user = await userService.getUserById(id);

            return res.status(200).json({
                success: true,
                data: user
            });

        } catch (err) {
            next(err);
        }

    }

    async updateUser(req, res, next) {

        try {

            const id = parseInt(req.params.id);

            const { name, email, age } = req.body;

            if (!name || !email || age === undefined) {
                return res.status(400).json({
                    success: false,
                    message: "name, email and age are required"
                });
            }

            const updatedUser = await userService.updateUser(id, {
                name,
                email,
                age
            });

            return res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: updatedUser
            });

        } catch (err) {
            next(err);
        }

    }

}

module.exports = new UserController();