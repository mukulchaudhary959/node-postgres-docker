const pool = require('../config/db');

class UserModel {

    async getUserById(id) {
        const query = `
            SELECT
                id,
                name,
                email,
                age
            FROM users
            WHERE id = $1
        `;

        const result = await pool.query(query, [id]);

        return result.rows[0];
    }

    async updateUser(id, user) {

        const query = `
            UPDATE users
            SET
                name = $1,
                email = $2,
                age = $3
            WHERE id = $4
            RETURNING *
        `;

        const values = [
            user.name,
            user.email,
            user.age,
            id
        ];

        const result = await pool.query(query, values);

        return result.rows[0];
    }

}

module.exports = new UserModel();