class produtoController {
    
    static criarProduto(req, res) {
        let produto = req.body;

        res.status(201).json({
            "status": "Criado",
            "codigo": 200,
            "mensagem": `O produto foi criado! Nome: ${produto.nome}, Valor: ${produto.preco}`
        });
    }

    static alterarProduto(req, res) {
        let id = req.params.id;
        let produto = req.body;

        res.status(200).json({
           "status": "Criado",
           "codigo": 200,
           "mensagem": `O produto ${id} foi alterado! Nome: ${produto.nome}, Valor: ${produto.preco}`
        });
    }

    static deletarProduto(req, res) {
        let id = req.params.id;
        let produto = req.body;

        res.status(200).json({
            "status": "Deletado",
            "codigo": 200,
            "mensagem": `O produto ${id} foi removido`
        });
    }

}

export default produtoController;