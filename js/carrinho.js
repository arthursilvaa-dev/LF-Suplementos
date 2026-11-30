
// CADASTRO DE PRODUTOS

const produtos = [

    {
        id: 1,
        nome: "Creatina Monohidratada",
        preco: 59.90
    },

    {
        id: 2,
        nome: "Creatina Sabor KitKat 500g",
        preco: 129.90
    },

    {
        id: 3,
        nome: "Creatina Pure - Sabor Laka Oreo | 500g",
        preco: 129.90
    },

    {
        id: 4,
        nome: "Whey Protein - Sabor Chocolate",
        preco: 109.90
    },

    {
        id: 5,
        nome: "Whey Protein - Sabor Morango",
        preco: 99.90
    },

    {
        id: 6,
        nome: "Kit 2 Energéticos Zero Açúcar",
        preco: 25.90
    },

    {
        id: 7,
        nome: "Caixa com 20 Barras de Proteína - 4 Sabores",
        preco: 32.90
    },

    {
        id: 8,
        nome: "Pílulas de Café",
        preco: 42.90
    },

    {
        id: 9,
        nome: "Camiseta Dry Fit Preta",
        preco: 59.90
    },

    {
        id: 10,
        nome: "Camiseta Dry Fit Branca",
        preco: 59.90
    },

    {
        id: 11,
        nome: "Camiseta Dry Fit Cinza Oversized",
        preco: 59.90
    },

    {
        id: 12,
        nome: "Shorts de Treino Preto (Dupla camada)",
        preco: 49.90
    },

    {
        id: 13,
        nome: "Shorts de Treino Cinza (Dupla camada)",
        preco: 49.90
    },

    {
        id: 14,
        nome: "Conjunto Moletom LF Cinza",
        preco: 54.90
    },

    {
        id: 15,
        nome: "Calça Reta Preta",
        preco: 89.90
    },

    {
        id: 16,
        nome: "Calça Jogger LF Old School",
        preco: 89.90
    },

    {
        id: 17,
        nome: "Luvas de Treino",
        preco: 29.90
    },

    {
        id: 18,
        nome: "Kit 3 Cadernos + 1 Caneta Premium",
        preco: 69.90
    },

    {
        id: 19,
        nome: "Garrafa Esportiva",
        preco: 39.90
    }

];


// RECUPERAR DADOS DO CARRINHO DO LOCAL STORAGE

let carrinho = [];

try {

    carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    if (!Array.isArray(carrinho)) {
        carrinho = [];
    }

} catch (erro) {

    carrinho = [];

}


// FORMATAR VALORES EM REAIS

function moeda(valor) {

    return valor.toLocaleString("pt-BR", {

        style: "currency",
        currency: "BRL"

    });

}


// ADICIONAR PRODUTOS AO CARRINHO

function adicionar(id) {

    let produto = produtos.find(function (p) {

        return p.id === id;

    });

    if (!produto) return;

    let item = carrinho.find(function (p) {

        return p.id === id;

    });

    if (item) {

        item.quantidade++;

    } else {

        carrinho.push({

            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: 1

        });

    }

    salvarCarrinho();

    mostrarCarrinho();

    alert("Produto adicionado ao carrinho!");

}


// SALVAR NO LOCAL STORAGE

function salvarCarrinho() {

    localStorage.setItem(

        "carrinho",

        JSON.stringify(carrinho)

    );

}


// MOSTRAR O CARRINHO

function mostrarCarrinho() {

    let lista = document.getElementById("listaCarrinho");

    // Verifica se a página possui a área do carrinho

    if (!lista) return;

    lista.innerHTML = "";

    let subtotalGeral = 0;

    if (carrinho.length === 0) {

        lista.innerHTML = `

            <p class="mensagem">
                Seu carrinho está vazio!
            </p>

        `;

    }


    carrinho.forEach(function (item) {

        let subtotal = item.preco * item.quantidade;

        subtotalGeral += subtotal;

        lista.innerHTML += `

            <div class="item">

                <div>

                    <strong>${item.nome}</strong>

                    <p>
                        ${moeda(item.preco)} cada
                    </p>

                    <p>
                        Subtotal: ${moeda(subtotal)}
                    </p>

                </div>

                <div class="quantidade">

                    <button onclick="alterarQuantidade(${item.id}, -1)">
                        -
                    </button>

                    <strong>${item.quantidade}</strong>

                    <button onclick="alterarQuantidade(${item.id}, 1)">
                        +
                    </button>

                </div>

                <button class="remover"
                    onclick="remover(${item.id})">

                    Remover

                </button>

            </div>

        `;

    });


    // CALCULAR DESCONTO

    let valorDesconto = 0;

    if (subtotalGeral > 500) {

        valorDesconto = subtotalGeral * 0.15;

    } else if (subtotalGeral > 250) {

        valorDesconto = subtotalGeral * 0.10;

    } else if (subtotalGeral > 100) {

        valorDesconto = subtotalGeral * 0.03;

    }

    let totalFinal = subtotalGeral - valorDesconto;


    // ATUALIZAR VALORES NA TELA

    document.getElementById("subtotal").textContent =
        moeda(subtotalGeral);

    document.getElementById("desconto").textContent =
        moeda(valorDesconto);

    document.getElementById("total").textContent =
        moeda(totalFinal);

}


// AUMENTAR OU DIMINUIR A QUANTIDADE

function alterarQuantidade(id, valor) {

    let item = carrinho.find(function (p) {

        return p.id === id;

    });

    if (item) {

        item.quantidade += valor;

        if (item.quantidade <= 0) {

            remover(id);

            return;

        }

    }

    salvarCarrinho();

    mostrarCarrinho();

}


// REMOVER PRODUTO

function remover(id) {

    carrinho = carrinho.filter(function (item) {

        return item.id !== id;

    });

    salvarCarrinho();

    mostrarCarrinho();

}


// LIMPAR CARRINHO

function limparCarrinho() {

    if (confirm("Deseja realmente limpar o carrinho?")) {

        carrinho = [];

        salvarCarrinho();

        mostrarCarrinho();

    }

}


// FINALIZAR COMPRA

function finalizarCompra() {

    if (carrinho.length === 0) {

        alert("Adicione produtos antes de finalizar!");

        return;

    }

    let total = 0;

    carrinho.forEach(function (item) {

        total += item.preco * item.quantidade;

    });


    // CALCULAR DESCONTO

    let desconto = 0;

    if (total > 500) {

        desconto = total * 0.15;

    } else if (total > 250) {

        desconto = total * 0.10;

    } else if (total > 100) {

        desconto = total * 0.03;

    }

    total = total - desconto;


    alert(

        "COMPRA FINALIZADA!\n\n" +

        "Total da compra: " + moeda(total) +

        "\n\nObrigado pela preferência!"

    );


    carrinho = [];

    salvarCarrinho();

    mostrarCarrinho();

}


// INICIALIZAR O SISTEMA

mostrarCarrinho();
