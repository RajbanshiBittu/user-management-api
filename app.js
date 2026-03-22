import express from 'express';
import {userRoutes} from './route/user.route.js';
import errorHandler from './utils/errorHandler.js';

const application = express();

application.use(express.json());

application.use('/api/v1', userRoutes);
application.use(errorHandler);


export default application;