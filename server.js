import application from './app.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT;

application.listen(process.env.PORT, () => {
    console.log(`Server is running at localhost:${PORT}`);
})