import express from 'express';
import {
    getUsersController,
    getUserController,
    createUserController,
    updateUserController,
    deleteUserController} from '../controllers/user.controller.js';


const router = express.Router();

router.get('/users', getUsersController);
router.get('/users/:id', getUserController);

router.post('/users', createUserController);

router.put('/users/:id', updateUserController);

router.delete("/users/:id", deleteUserController);


export {router as userRoutes};