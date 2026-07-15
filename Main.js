function criarProduto(
    nome,
    sku,
    preco,
    estoque,
    categoria,
){
    return {
        nome : nome,
        sku : sku,
        preco : preco,
        estoque : estoque,
        categoria : categoria
    } ;
}
const extensao = criarProduto("extensao" , "OOM-0001", 41.00, 15, "Construção");
const iphone = criarProduto("Iphone" , "OOM-0002", 1200.00, 30, "Informática" );
const notebook = criarProduto("Notebook" , "OOM-0003", 3400.00, 20, "Informática");

console.log(extensao);
console.log(iphone);
console.log(notebook);