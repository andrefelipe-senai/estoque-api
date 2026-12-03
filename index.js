import dotenv from 'dotenv';
dotenv.config();
import app from './src/config/server.js';
import db from './src/database/database.js';

app.listen(process.env.NODE_PORT, () => {console.log('Servidor rodando na porta ' + process.env.NODE_PORT);});