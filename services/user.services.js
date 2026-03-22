import {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
} from '../repository/user.repository.js';


export const getUsersServices = async (query) => {
    return await getAllUsers(
        query.search,
        query.sort,
        query.order
    );
};

export const getUserServices = async (id) => {
    const user = await getUserById(id);
    if(!user){
        throw new Error(`User not found`);
    }
    return user;
};

export const createUserServices = async (data) => {
    if(!data.name || !data.email){
        throw new Error(`name & email are required`);
    }
    const user = await createUser(data);
    return user;
}

export const updateUserServices = async (id, data) => {
    const result = await updateUser(id, data);
    if(result.updated===0){
        throw new Error(`User not found`);
    }
    return result;
}

export const deleteUserServices = async (id) => {
    const result = await deleteUser(id);
    if(result.deleted===0){
        throw new Error(`User not found`);
    }
    return result;
}