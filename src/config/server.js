import express, { json, urlencoded } from 'express';
const app = express();

import { loggerMiddleware } from '../middleware/index.js';

// importando as rotas
import routes from '../routes/index.js';

app.use('/api', routes);

app.use(json());
app.use(urlencoded({ extended: true }));
app.use(loggerMiddleware);

export default app;