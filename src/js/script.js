
//Variável global para armazenar a quantidade
let quantidadeItems =0;

//função para adicionar o item no carrinho
function adicionarCarrinho(nomeJogo){
    //incrementar o contador
    quantidadeItems++;
    // Seleciona o Elemento do contador no HTML  pelo ID
    const displayContador = document.getElementById("carrinho-contador");
    // Mostra o texto na tela
    displayContador.innerText = `Items: ${quantidadeItems}`;

    //Resultado para o usuário
    console.log(`Sucesso: ${nomeJogo} adicionado ao carrinho`);
    alert(`${nomeJogo} foi adicionado ao carrinho`);
}

// DARK MODE

const themeDisplay = document.getElementById("theme");

themeDisplay.addEventListener('click', ()=> {
    document.body.classList.toggle("light-mode");
});

//SLIDESHOW

let slideAtual =0;

const slides =document.querySelectorAll('.slide');

function slideShow(){
    //Percorre todos os slides e remove a classe active de cada um 
    slides.forEach(slide =>slide.classList.remove("active"));
    //incrementa o contador para passar o proximo slide
    slideAtual++;
    //verifica se o contador passou do limite de slides, se sim ele volta para o primeiro slide
    if(slideAtual > slides.length) {slideAtual =1;}
    //adiciona a classe active alo slide atual
    slides[slideAtual - 1].classList.add("active");
    // função que muda o slide a cada 3 segundos
    setTimeout(slideShow,3000);
}
slideShow();