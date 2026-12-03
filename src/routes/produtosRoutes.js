import { Router } from 'express';
const router = Router();

import produtosController from '../controllers/produtosController.js'

router.post('/', produtosController.criarProduto);
router.put('/:id', produtosController.alterarProduto);
router.delete('/:id', produtosController.deletarProduto);

router.get('/', (req, res) => {
    res.status(200).json({
        "status": "Sucesso",
        "codigo": 200,
        "mensagem": "Lista de produtos"
    });
});

export default router;