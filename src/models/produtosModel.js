import db from '../database/database.js'
class ProdutoModel {

    constructor ({
        id=null, preco, nome
    })  {
            this.id = id;
            this.preco = preco;
            this.nome = nome;
        }

        criar(){
            return db("produtos").insert({
                nome: this.nome,
                preco: this.preco
            }).then((result) => {
                this.id = result[0];
            }).catch((err) => {
                console.log(err);
            })
        }

    static alterar(){}
    static apagar(){}
    static listar(){}
    
}

export default ProdutoModel;

