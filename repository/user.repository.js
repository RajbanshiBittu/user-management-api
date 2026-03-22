import db from '../config/db.config.js';

export const getAllUsers = async (search, sort, order) => {
    return new Promise((resolve, reject) => {
        let query = `SELECT * FROM users`;
        let params = [];

        if(search){
            query += ` WHERE name LIKE ?`;
            params.push(`%${search}%`);
        }

        if(sort){
            query += `ORDER BY ${sort} ${order || 'ASC'} `;
        }

        db.all(query, params, (err, rows) => {
            if(err){
                reject(err)
            }else{
                resolve(rows)
            }
        });
    });
};

export const getUserById =  (id) => {
    return new Promise((resolve, reject) => {
        db.get(`SELECT * FROM users WHERE id = ?`, [id], (err, row) => {
            if(err) reject(err);
            else resolve(row)
        });
    });
};

export const createUser = (user) => {
    return new Promise((resolve, reject) => {
        if(!user || typeof user !== 'object'){
            return reject(new Error('Invalid user data'));
        }
        const {name, age, email} = user;

        db.run(
            `INSERT INTO users(name, email, age) VALUES(?, ?, ?)`,
            [name, email, age],
            function(err){
                if(err) reject(err);
                else resolve({id: this.lastID, ...user});
            }
        );
    });
};

export const updateUser = (id, user) => {
    return new Promise((resolve, reject) => {
        if(!user || typeof user !== 'object'){
            return reject(new Error('Invalid user data'));
        }
        const {name, age, email} = user;

        db.run(
            `UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?`,
            [name, email, age, id],
            function(err){
                if(err) reject(err);
                else resolve({updated: this.changes});
            }
        )

    })
}

export const deleteUser = (id) => {
    return new Promise((resolve, reject) => {
        db.run(
            `DELETE FROM users WHERE id=?`,
            [id],
            function(err){
                if(err) reject(err);
                else resolve({deleted: this.changes});
            }
        )
    })
}