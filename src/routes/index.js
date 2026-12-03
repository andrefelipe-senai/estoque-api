import {Router} from 'express';
const router = Router();

import produtoRoutes from './produtosRoutes.js';

// registrar e montar as rotas de produtos
router.use('/produtos', produtoRoutes);

export default router;