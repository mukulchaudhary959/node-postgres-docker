const userModel = require('../models/userModel');

class UserService {

    async getUserById(id) {

        const user = await userModel.getUserById(id);

        if (!user) {
            const error = new Error('User not found');
            error.status = 404;
            throw error;
        }

        return user;
    }

    async updateUser(id, body) {

        const existingUser = await userModel.getUserById(id);

        if (!existingUser) {
            const error = new Error('User not found');
            error.status = 404;
            throw error;
        }

        const updatedUser = await userModel.updateUser(id, body);

        return updatedUser;
    }
}

module.exports = new UserService();