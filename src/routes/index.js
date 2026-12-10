import {Router} from 'express';
const router = Router();

import produtosRoutes from './produtoRoutes.js';
import usuariosRoutes from './usuarioRoutes.js';

// registrar e montar as rotas de produtos
router.use('/produtos', produtosRoutes);
router.use('/usuarios', usuariosRoutes);

export default router;