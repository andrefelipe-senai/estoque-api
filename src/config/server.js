import express, { json, urlencoded } from 'express';
const app = express();

import { loggerMiddleware } from '../middleware/index.js';
import routes from '../routes/index.js';


app.use(json());

app.use(urlencoded({ extended: true }));

//importar as rotas depois do middleware para formatar o body, caso contrário, não vai funcionar


app.use('/api', routes);

app.use(loggerMiddleware);

export default app;