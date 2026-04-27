let produtos = [];

function adicionarProduto() {
    let nome = document.getElementById("nome").value.trim();
    let preco = parseFloat(document.getElementById("preco").value);

    if (nome === "" || isNaN(preco)) {
        alert("Preencha nome e preço corretamente!");
        return;
    }

    produtos.push({ nome, preco });

    document.getElementById("nome").value = "";
    document.getElementById("preco").value = "";

    atualizarLista();
}

function atualizarLista() {
    let lista = document.getElementById("lista");
    let total = document.getElementById("total");

    lista.innerHTML = "";

    let soma = 0;

    produtos.forEach(produto => {
        lista.innerHTML += `<li>${produto.nome} - R$ ${produto.preco.toFixed(2)}</li>`;
        soma += produto.preco;
    });

    total.innerHTML = "Total: R$ " + soma.toFixed(2);
}