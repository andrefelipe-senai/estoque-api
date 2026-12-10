import { Router } from 'express';
const router = Router();

import ProdutoController from '../controllers/produtoController.js';

router.post('/', ProdutoController.criar);
router.put('/:id', ProdutoController.alterar);
router.delete('/:id', ProdutoController.apagar);
router.get('/', ProdutoController.listar);

export default router;