import { Router } from 'express';
const router = Router();

import UsuarioController from '../controllers/usuarioController.js';

router.post('/', UsuarioController.criar);
/*
router.put('/:id', UsuarioController.alterar);
router.delete('/:id', UsuarioController.apagar);
router.get('/', UsuarioController.listar);
*/

export default router;