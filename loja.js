class produto{
 constructor(nome, preco); {
     this.preco = preco


     
     
    }
}


class car{
    cosntructor() {
     this.produtos = []


    }
    adicionarproduto(produto) {
        this.produtos.push(produto) {
        
            calculartotal(){
              return this.produtos

calculartotal(){
 retrurn this.produtos.reduce((total, p) => total + p.preco, 0)

}
            }


        }
    }
}