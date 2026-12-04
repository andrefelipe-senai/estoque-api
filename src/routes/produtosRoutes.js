import { Router } from 'express';
const router = Router();

import ProdutosController from '../controllers/produtosController.js'

router.post('/', ProdutosController.criarProduto);
router.put('/:id', ProdutosController.alterarProduto);
router.delete('/:id', ProdutosController.apagarProduto);

router.get('/', (req, res) => {
    res.status(200).json({
        "status": "Sucesso",
        "codigo": 200,
        "mensagem": "Lista de produtos"
    });
});

export default router;