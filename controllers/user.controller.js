import {
    getUsersServices,
    getUserServices,
    createUserServices,
    updateUserServices,
    deleteUserServices
} from '../services/user.services.js';

export const getUsersController = async (req, res, next) => {
    try {
        const users = await getUsersServices(req.query);
        return res.status(200).json(users);
        next();
    } catch (error) {
        return res.status(500).json({error: `Unable to get users data`, message: error.message});
    }
}

export const getUserController = async (req, res, next) => {
    try {
        const user = await getUserServices(req.params.id);
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({error:``, message: error.message});
    }
}

export const createUserController = async (req, res, next) => {
    try {
        const user = await createUserServices(req.body);
        return res.status(201).json({message: `User created successfully`, user: user});
    } catch (error) {
        return res.status(500).json({error:``, message: error.message});
    }
}

export const updateUserController = async (req, res, next) => {
    try {
        const user = await updateUserServices(req.params.id, req.body);
        return res.status(200).json({message: `users data updated successfully`, user: user});
    } catch (error) {
        return res.status(500).json({error:``, message: error.message});
    }
}

export const deleteUserController = async (req, res, next) => {
    try {
        const user = await deleteUserServices(req.params.id);
        return res.status(200).json({message: `User data deleted`, user: user});
    } catch (error) {
        return res.status(500).json({error:``, message: error.message});
    }
}