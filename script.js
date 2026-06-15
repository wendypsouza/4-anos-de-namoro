document.addEventListener("DOMContentLoaded", () => {
    localStorage.removeItem("tempoMusica");
});
const containerCoracoes =
document.querySelector(".coracoes");

if(containerCoracoes){

setInterval(()=>{

const coracao =
document.createElement("div");

coracao.classList.add("coracao");

coracao.innerHTML = "❤️";

coracao.style.left =
Math.random() * 100 + "%";

coracao.style.fontSize =
(Math.random()*30 + 25) + "px";

coracao.style.animationDuration =
(Math.random()*5 + 6) + "s";

containerCoracoes.appendChild(coracao);

setTimeout(()=>{

coracao.remove();

},12000);

},300);

}
/* Sobre o quiz1*/
function verificarQuiz1(){

let pontos = 0;

const respostas =
document.querySelectorAll('input[type="radio"]:checked');

respostas.forEach(resposta=>{
    pontos += Number(resposta.value);
});

const resultado =
document.getElementById("resultadoQuiz");

if(!resultado) return;

if(pontos >= 2){

resultado.innerHTML = `
<h2 style="color:#7CFC00;">
🔓 Temporada 2 Desbloqueada
</h2>

<button
class="btn-verificar"
onclick="window.location.href='temporada2.html'">

❤️ Continuar

</button>
`;

}else{

resultado.innerHTML = `
<h2 style="color:#ff5a5a;">
💔 Tente novamente
</h2>
`;
}

}
/* Criação do segundo quiz.*/
function verificarQuiz2(){

let pontos = 0;

const respostas =
document.querySelectorAll('input[type="radio"]:checked');

respostas.forEach(resposta=>{
    pontos += Number(resposta.value);
});

const resultado =
document.getElementById("resultadoQuiz2");

if(!resultado) return;

if(pontos >= 2){

resultado.innerHTML = `
<h2 style="color:#7CFC00;">
🔓 Temporada 3 Desbloqueada
</h2>

<button
class="btn-verificar"
onclick="window.location.href='temporada3.html'">

❤️ Continuar

</button>
`;

}else{

resultado.innerHTML = `
<h2 style="color:#ff5a5a;">
💔 Tente novamente
</h2>
`;
}

}
/*Temporada 3*/
const cartas = [

`<h2>💌 Carta 1</h2>

<p>
Meu amor,
<br><br>

Este terceiro ano me mostrou que o nosso amor não foi apenas mantido, ele foi fortalecido.

Entre os dias simples e os momentos especiais, tivemos cada vez mais certeza de que queremos continuar escrevendo a nossa história juntos.

E o mais bonito de tudo foi aprender a caminhar de mãos dadas com você e com Deus guiando nossos passos.
</p>`,

`<h2>💌 Carta 2</h2>

<p>
Amor,
<br><br>

Neste ano, descobri que amar você é escolher você todos os dias.

Nossa relação amadureceu, nossa cumplicidade cresceu e nossos sonhos ficaram ainda mais alinhados.

Sou grata porque, além de nos aproximarmos um do outro, nos aproximamos de Deus, que tem sido o alicerce da nossa caminhada.
</p>`,

`<h2>💌 Carta 3</h2>

<p>
Meu bem,
<br><br>

Se alguém me perguntasse o que marcou nosso terceiro ano, eu diria: propósito.

Construímos mais do que memórias; fortalecemos nossa fé, nossos planos e a certeza de que queremos viver muitos capítulos juntos.

Você continua sendo uma das respostas mais bonitas das minhas orações.
</p>`,

`<h2>💌 Carta 4</h2>

<p>
Meu amor,
<br><br>

Este ano foi uma confirmação do que meu coração já sabia: quero continuar escrevendo nossa história ao seu lado.

Em cada desafio e em cada conquista, Deus nos mostrou que o amor cresce quando é cuidado com paciência, fé e carinho.

E eu amo viver tudo isso com você.
</p>`
];

let cartaAtual = -1;

const cartaTexto =
document.getElementById("cartaTexto");

const btnCarta =
document.getElementById("btnCarta");

if(cartaTexto && btnCarta){

btnCarta.addEventListener("click", ()=>{

cartaAtual++;

if(cartaAtual < cartas.length){

cartaTexto.style.display = "block";

cartaTexto.innerHTML =
cartas[cartaAtual];

btnCarta.textContent =
"❤️ Continuar";

}else{

cartaTexto.innerHTML = `

<h2>🎁 Algumas lembranças não cabem apenas em palavras</h2>

<p>

Separei algumas memórias desses 3 anos que ficaram guardadas com muito amor e carinho no meu coração.

<br><br>

Clique nos presentes para revelá-las. ❤️

</p>

<div class="presentes-container">

<div class="presente" onclick="abrirPresente(this,'fotos/25.jpeg')">🎁</div>

<div class="presente" onclick="abrirPresente(this,'fotos/26.jpeg')">🎁</div>

<div class="presente" onclick="abrirPresente(this,'fotos/27.jpeg')">🎁</div>

<div class="presente" onclick="abrirPresente(this,'fotos/28.jpeg')">🎁</div>

<div class="presente" onclick="abrirPresente(this,'fotos/29.jpeg')">🎁</div>

<div class="presente" onclick="abrirPresente(this,'fotos/30.jpeg')">🎁</div>

</div>

<div id="avisoFinal"></div>

`;

btnCarta.style.display = "none";

}

});

}
let presentesAbertos = 0;

function abrirPresente(elemento,foto){

if(elemento.classList.contains("aberto")){
return;
}

elemento.classList.add("aberto");

elemento.innerHTML =
`<img src="${foto}" alt="">`;

presentesAbertos++;

if(presentesAbertos === 6){

document.getElementById("avisoFinal").innerHTML = `

<div class="aviso-importante">

<h2>⚠️ Aviso Importante</h2>

<p>

Você chegou ao final da Temporada 3.

<br><br>

Entre cartas, memórias e momentos especiais, revivemos um ano que fortaleceu ainda mais a nossa história.

<br><br>

Foi um capítulo marcado por amor, companheirismo e pela certeza de que queremos continuar escrevendo as próximas páginas juntos.

<br><br>

Mas toda boa temporada prepara o caminho para a próxima…

<br><br>

A Temporada 4 guarda uma lembrança especial que precisa ser reconstruída peça por peça.

<br><br>

Pronto para descobrir o que está escondido?

</p>

<button class="btn-continuar"
onclick="window.location.href='puzzle.html'">

🧩 Revelar Temporada 4

</button>

</div>

`;

}

}

/*CRIAÇÃO DO PUZZLE */

let pecasRemovidas = 0;

function removerPeca(peca){

if(peca.classList.contains("sumiu")){
return;
}

peca.classList.add("sumiu");

peca.style.opacity = "0";

peca.style.pointerEvents = "none";

pecasRemovidas++;

if(pecasRemovidas === 10){

document.getElementById("finalPuzzle").innerHTML = `

<div class="aviso-importante">

<h2>
❤️ Lembrança Revelada ❤️
</h2>

<p>

Você acabou de ver uma das memórias mais especiais desta temporada :P 
<br>
Mas ainda não chegamos ao fim.

Você está pronto para o que vem a seguir? 
<br>
P.s. Os produtores desta temporada recomendam prosseguir com um sorriso no rosto, pois você está próximo de tomar uma decisão importante.

</p>

<button
class="btn-continuar"
onclick="window.location.href='contrato.html'">

📜 Renovar Contrato

</button>

</div>

`;

}

}

/* CONTRATO */
function assinarContrato(){

const nome =
document.getElementById("nomeContrato").value.trim();

if(nome === ""){

alert("Por favor, assine o contrato ❤️");

return;

}

const area =
document.getElementById("areaContrato");

const mensagens = [

"🔍 Consultando cartório dos apaixonados...",

"📂 Verificando histórico de abraços...",

"❤️ Conferindo compatibilidade romântica...",

"☕ Analisando quantidade de momentos felizes...",

"🐶 Verificando aprovação dos nossos filhos...",

"💋 Contabilizando beijinhos registrados...",

"📜 Validando assinatura...",

"⚖️ Consultando setor jurídico do amor...",

"✅ Contrato aprovado."
];

let indice = 0;

area.innerHTML = `
<div class="tela-analise">
<div id="mensagemAnalise"></div>
</div>
`;

const mensagem =
document.getElementById("mensagemAnalise");

mensagem.textContent = mensagens[0];

const intervalo = setInterval(()=>{

indice++;

if(indice < mensagens.length){

mensagem.textContent =
mensagens[indice];

}else{

clearInterval(intervalo);

area.innerHTML = `

<div class="resultado-contrato">

<div class="selo-aprovado">
❤️ CONTRATO APROVADO ❤️
</div>

<p>

Após rigorosa análise jurídica,
emocional e romântica,
o relacionamento foi considerado apto para renovação.

<br><br>

Prazo de vigência:

<br>

<span style="color:#ff4d6d;font-weight:bold;">
<u>Indeterminado</u>
</span>

<br><br>

Validade:
Até que Deus permita e o amor continue sendo cultivado diariamente.

<br><br>

Registro:
Cartório dos Apaixonados
<br>
Protocolo nº 16062022 💘

<br><br>

Status:
RENOVADO PARA NOVAS TEMPORADAS 🎬❤️

<br><br>

Assinado eletronicamente por:

<br><br>

<u><strong>${nome} ❤️</strong>

</p>

<br>

<button
class="btn-continuar"
onclick="window.location.href='final.html'">

🎬 Assistir Cena Pós-Créditos

</button>

</div>

`;

}

},2000);

}
document.addEventListener("DOMContentLoaded", ()=>{

const clausulas =
document.querySelectorAll(".clausula");

if(clausulas.length === 0) return;

clausulas.forEach((clausula,index)=>{

setTimeout(()=>{

clausula.style.transition =
"0.8s";

clausula.style.opacity =
"1";

clausula.style.transform =
"translateY(0)";

}, index * 2000);

});

});
/* PARTE FINAL */

const videoFinal =
document.getElementById("videoFinal");

if(videoFinal){

videoFinal.addEventListener("ended", ()=>{

document.getElementById("mensagemFinal").innerHTML = `

<div class="mensagem-final">

<h2>⏳ Carregando próximas temporadas...</h2>

</div>

`;

setTimeout(()=>{

document.getElementById("mensagemFinal").innerHTML = `

<div class="mensagem-final">

<h2>❤️ Em produção...</h2>

</div>

`;

},3000);

setTimeout(()=>{

document.getElementById("mensagemFinal").innerHTML = `

<div class="mensagem-final">

<h1 class="titulo-temporada">

Renovado para muitas temporadas 🎬❤️

</h1>

<p>

Obrigado por viver cada capítulo desta história comigo.

<br><br>

Eu te amo. ❤️

</p>

</div>

`;

},5000);

});

}

/*MÚSICA*/
const musica = document.getElementById("musicaFundo");

if(musica){

    const tempoSalvo =
    localStorage.getItem("tempoMusica");

    if(tempoSalvo){
        musica.currentTime = tempoSalvo;
    }

    musica.addEventListener("timeupdate", ()=>{

        localStorage.setItem(
            "tempoMusica",
            musica.currentTime
        );

    });

}
document.addEventListener("DOMContentLoaded", ()=>{

const frases =
document.querySelectorAll(".frase-poscredito");

if(frases.length === 0) return;

frases.forEach((frase,index)=>{

setTimeout(()=>{

frase.style.transition =
"0.8s";

frase.style.opacity =
"1";

frase.style.transform =
"translateY(0)";

}, index * 1000);

});

});