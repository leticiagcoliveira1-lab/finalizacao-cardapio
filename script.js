// Cria uma variável do tipo vetor-dicionário que armazenará o valor
// De cada produto selecionado.
let valor_produtos_carrinho = new Map();

// Cria uma variável do tipo vetor-dicionário que armazenará o nome
// De cada tipo de produto (pizza salgada, pizza doce e bebida) selecionado.
let nome_produtos_carrinho = new Map();

// Formata números para Reais (R$)
const brlFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

// querySelectorALL procura por todos os elementos HTMLH que possuem 
// A classe ".container".

// Selecione o 2º elemento HTML que possui a classe .container
const secao_cardapio = document.querySelectorAll(".container")[1];
// Selecione o 3º elemento HTML que possui a classe .contaiber
const secao_carrinho = document.querySelectorAll(".container")[2];

// Atualiza o preço totaldos produtos selecionados no botão "Ver no carrinho"
function atualizaPrecoTotalProdutos() {
    // Exibe o valor dos produtos selecionados no vetor-dicionário.
    console.log(valor_produtos_carrinho);
    
    // Exibe o nome dos produtos selecionados no vetor-dicionário.
    // console.log(nome_produtos_carrinho);
    
    // Chama a função somaTotalProdutos() que retorna o valor da soma 
    // De todos os produtos selecionados no carrinho
    let soma = somaTotalProdutos();
    
    // Formatação da soma em formato de moeda
    // Por exemplo, "45" se torna "R$ 45,00"
    let total = brlFormatter.format(soma);
    
    // Encontra o botão de carrinho na página 
    let botao_carrinho = document.querySelector(".btn-checkout");
    // Atualiza o conteúdo HTML dentro do botão 
    botao_carrinho.innerHTML = "<i class='bi bi-cart-fill me-2'></i>Ver carrinho ("+total+")";
    
    if (soma == 0) { 
        // Desabilita o clique no botão caso o valor da soma seja igual a zero, 
        // Ou seja, se nenhum produto foi selecionado.
        botao_carrinho.classList.add("disabled");
        
    } else {
        // Se a soma do valor dos produtos for maior do que zero,
        // Remove a classe "disable" para habilitar o botão de carrinho.
        botao_carrinho.classList.remove("disabled");
    }
    
    // Atualiza subtotal na seção 'Seu pedido'
    let subtotal = document.querySelector("#subtotal");
    subtotal.innerHTML = brlFormatter.format(soma);
    
    // Obtém o elemento HTML que contém o valor da taxa de entrega
    let taxa_entrega = document.querySelector("#taxa-entrega");
    // Lê o texto dentro do elemento HTML com ID "taxa_entrega"
    taxa_entrega = taxa_entrega.textContent;
    // Substitui "," (vírgula) por "." (ponto) porque números
    // Quebrados em JavaScript usam . como separador ao invés de,
    taxa_entrega = taxa_entrega.replace(",", ".")
    // Extrai somente o valor numérico da taxa de entrega
    // Removendo o 'R$' na frente do valor.
    taxa_entrega = parseFloat(taxa_entrega.match(/\d+.\d+/)[0])
    
    // Substitui o valor do elemento HTML com ID "total" pela
    // Soma dos itens selecionados + valor da taxa de entrega 
    let valor_total = document.querySelector("#valor-total");
    valor_total.innerHTML = brlFormatter.format(soma + taxa_entrega);
}

function atualizaListaItensPedidos () {
    // Procura pelo elemento ID "Itens recebidos" 
    // Documento HTLM
    let recibo = document.querySelector("#itens-recibo");
    
    // Limpa a lista de produtos no recibo
    recibo.innerHTML = '';
    
    // Escreve o nome dos produtos selecionados no console
    console.log(nome_produtos_carrinho);
    
    // Para cada item selecionado (pizza salgada, pizza doce  e bebidas)
    for (const [key, value] of nome_produtos_carrinho) {
        // Adiciona um item ao recibo somente o seu valor for diferente de zero (0).
        // Essa verificação evita que os itens de "Nenhuma pizza" sejam exibidos no recibo.
        if (valor_produtos_carrinho.get(key) !== 0) {
            // Cria um novo item na lista 
            const listItem = document.createElement("li");
            // Adiciona classes CSS no item de lista para estilizar o elemento
            listItem.className = 'list-group-item d-flex justify-content between align-items-center';
            
            // Adiciona o nome do produto e o seu preço ao item da lista 
            listItem.innerHTML = `
                <div>
                    <h6 class="mb-0">${nome_produtos_carrinho.get(key)}</h6>
                    <small class="text-muted">${brlFormatter.format(valor_produtos_carrinho.get(key))}</small>
                </div>
            `;
            
            // Adiciona o item a lista HTML:
            recibo.appendChild(listItem);
        }
    }
}

function atualizaCupomDesconto() {
    // Cria um vetor que contém uma relação de códigos válidos
    const cupons_disponiveis = {
        'DESCONTO10' : { tipo: 'valor', valor: 10.00 },
        'CUPOM20' : { tipo: 'valor', valor: 0.20 }
    };
    
    // Obtém o campo que contém o código de cupom
    let cupom_codigo = document.querySelector("#cupom-codigo");
    
    // Lê o valor do campo do código de cupom,
    // Converte o código de cupom para letras maiúscula s(toUpperCase)
    // Remove espaços no início e no fim do código de cupom (.trim())
    cupom_codigo.value = cupom_codigo.value.toUpperCase().trim();
    
    // Tenta correlanciar o código de cupom digitado com o 
    // Vetor de cupons_disponiveis
    let cupom = cupons_disponiveis[cupom_codigo.value];
    
    // Obtém o elemento que existe a mensagem ao usuário 
    // Se o cupom de desconto digitado é valido ou não
    let cupom_mensagem = document.querySelector("#cupom-mensagem");
    
    // Se um cupom de desconto corresponde ao código 
    // De cupom digitado pelo usuário foi encontrado no
    // Vetor de cupons_disponiveis
    if (cupom) {
        // Soma o valor total dos produtos no carrinho
        let bool_soma_taxa_entrega = true;
        let soma = somaTotalProdutos(bool_soma_taxa_entrega);
        let valor_desconto = 0;
        
        switch (cupom.tipo) {
            case 'valor':
            // Atualiza o valor da soma para aplicar o 
            // Valor fixo de desconto (ex: -10 reais de descanso)
            valor_desconto = cupom.valor;
            break;
            case 'porcentagem':
            // Atualiza o valor da soma para aplicar o 
            // Percentual de desconto (ex: 20%)
            //  Ex: R$ 10 * 0,20 = R$ 2,00 de desconto
            valor_desconto = soma * cupom.valor;
            break;
        }
        
        // Desconta o valor do desconto do valor total do carrinho
        soma = soma - valor_desconto;
        if (soma < 0) {
            // Se a soma (valor total, incluindo taxa de entrega) for 
            // Menor do que zero (valor negativo, por exemplo, -R$3,00)
            // Altera o valor da soma para zero (pedindo grátis)
            soma = 0;
        }
        // Obtém o elemento HTML que mostra o valor (em reais) do desconto
        let el_valor_desconto = document.querySelector("#cupom-desconto");
        // Altera o texto com o valor do desconto em Reais (R$)
        el_valor_desconto.textContent = "- " + brlFormatter.format(valor_desconto); 
        
        // Obtém o elemento HTML que mostra o valor total (em Reais)
        let el_valor_total = document.querySelector("#valor-total")
        el_valor_total.textContent = brlFormatter.format(soma);
        
        // O cupom de desconto digitado foi encontrado no vetor 
        cupom_mensagem.textContent = "Cupom aplicado com sucesso.";
        // Exibe o texto em verde (text-success) e letras pequenas (small)
        cupom_mensagem.className = "text-success small";
    } else {
        // O cupom de desconto digitado não foi encontrado no vetor 
        cupom_mensagem.textContent = "Cupom inválido ou expirado.";
        // Exibe o texto em vermelho (text-danger) e letras pequenas (small)
        cupom_mensagem.className = "text-danger small";
        
    }
}

// Retorna a soma total dos itens selecionados no carrinho
function somaTotalProdutos(boolSomaTaxaEntrega = false) {
    // Cria uma variável que armazena o resultado da soma dos produtos.
    let soma = 0;// 
    
    // Para cada preço de produto no vetor dicionário,
    // Soma o valor do produto a variável "soma".
    for (const [key, value] of valor_produtos_carrinho) {
        soma = soma + value;
    }
    
    console.log("Valor da soma dos produtos: " + soma);
    
    // Obtém o elemento HTML que contém o valor da taxa de entrega
    let taxa_entrega = document.querySelector("#taxa-entrega");
    // Lê o texto dentro do elemento HTML com ID "taxa_entrega"
    taxa_entrega = taxa_entrega.textContent;
    // Substitui "," (vírgula) por "." (ponto) porque números
    // Quebrados em JavaScript usam . como separador ao invés de,
    taxa_entrega = taxa_entrega.replace(",", ".")
    // Extrai somente o valor numérico da taxa de entrega
    // Removendo o 'R$' na frente do valor.
    taxa_entrega = parseFloat(taxa_entrega.match(/\d+.\d+/)[0])
    
    // Substitui o valor do elemento HTML com ID "total" pela
    // Soma dos itens selecionados + valor da taxa de entrega 
    let valor_total = document.querySelector("#valor-total");
    valor_total.innerHTML = brlFormatter.format(soma + taxa_entrega);
    
    // Retorna o resultado da soma
    if (boolSomaTaxaEntrega) {
        return soma + taxa_entrega
    } else {
        // Retorna o resultado da soma do carrinho
        return soma; 
    }
}

function aplicaCupomDesconto(event) {
    // alert("Olá mundo!");
    
    // Verifica se a tecla pressionada foi a tecla "Enter" do teclado
    if (event.key == "Enter") {
        // Se o usuário pressiona a tecla "Enter" do teclado,
        // Envia um evento que pressiona o botão "Aplicar"
        let btn_aplicar_cupom = document.querySelector("#btn-cupom-aplicar");
        btn_aplicar_cupom.click();
    }
}
// Recebe como parametro o elemento HTMl (el) de botão 
// Onde o clique foi efetuado
function exibirContainer(el) {
    // Se o clique foi no botão "Ver carrinho"
    if (el.classList.contains("btn-checkout")) {
        // Oculta o cardápio (tela de seleção de itens)
        secao_cardapio.classList.remove('active');
        secao_cardapio.classList.add('fixed-top');
        
        // Exibe a seção "Seu pedido"
        secao_carrinho.classList.remove('fixed-top');
        secao_carrinho.style.paddingTop = "0";
        secao_carrinho.classList.add('active');
    } else {
        // Se o clique foi gerado á partir do botão "Voltar"
        
        // Oculta a seção "Seu pedido"
        secao_carrinho.classList.remove('active');
        secao_carrinho.classList.add('fixed-top');
        secao_carrinho.style.paddingTop = '100px';
        
        // Exibe o cardápio (tela de seleção de itens)
        secao_cardapio.classList.remove('fixed-top');
        secao_cardapio.classList.add('active');
    }
}

// Variável global que armazena todos os elementos "label" da página.
// É uma variável do tipo "constante" pois não prentedemos adicionar
// Novos elementos "label" a página HTML depois de carregada.
const labels = document.querySelectorAll('label');

// Para cada "label"
labels.forEach(label => {
    // Adiciona uma função a ser executada ao clicar
    // Em cada elemento HTML "label".
    label.addEventListener('click', () => {
        // Econtra o seletor de rádio (bolinha) do sabor
        let sabor = label.querySelector('input');
        
        // Encontra o preço do sabor (parágrafo com a classe "h6").
        let preco = label.querySelector('p.h6');
        
        try {
            // Lê o texto dentro do parágrafo de preço (ex: R$25,00)
            preco = preco.textContent;
            // Substitui "," (vírgula) por "." (ponto) para permitir a conversão 
            // Para números quebrados em JavaScript. Ex: "R$ 25,50" se torna "R$ 25.50".
            preco = preco.replace(",", ".");
            // Extrai apenas o valor do preço (remove o "R$") e converte a variável 
            // Para número quebrado (float). Ex: "R$ 25,50" se torna "25.50".
            preco = parseFloat(preco.match(/\d+.\d+/)[0]); 
        } catch (error) {
            preco = 0;
        }
        
        // Exibe o ID e Valor do sabor na tela.
        //alert("ID do sabor: " + sabor.id + "\n" + "Valor do sabor: R$ " + preco);
        
        // Adiciona/Substitui o valor do vetor-dicionário pelo preço do produto atual.
        valor_produtos_carrinho.set(sabor.name, preco);
        // O "value" dos seletores de sabor (bolinha) é compartilhada entre dois
        // Os sabores do mesmo tipo.
        // Por exemplo, ao selecionar um sabor de pizza salgada e depois selcionar outra pizza salgada,
        // O valor da pizza atual no vetor-dicionário "valor_produtos_carrinhos" vai ser atualizado
        // De acordo com o preço do novo sabor da pizza salgada selecionado.
        //
        // Exemplo:
        // valor_produtos_carrinhos.set(pizza-salgada, 45);
        // valor_produtos_carrinhos.set(pizza-doce, 45);
        // valor_produtos_carrinhos.set(bebidas, 5);
        console.log(valor_produtos_carrinho);
        
        // Obtém o nome do protudo
        let nome = label.querySelector("h5");
        
        // Salva o nome do produto em um vetor-dicionário.
        nome_produtos_carrinho.set(sabor.name, nome.textContent);
        
        // Atualiza o preço total dos produtos selecionados no botão "Ver carrinho"
        atualizaPrecoTotalProdutos();
        
        // Atualiza a lista de itens exibida na seção 'Seu pedido'
        atualizaListaItensPedidos();
        
        // Toda vez que o cliente selecionar um item (pizza ou bebida)
        
        // Toda vez que o cliente selecionar um item (pizza ou bebida)
        // Atualiza o cartão que contém o subtotal e total da compra.
    });
});

