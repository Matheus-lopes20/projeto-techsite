// ----------------------------------------------
// 1. TYPING EFFECT NO HEADER
// ----------------------------------------------
const texto = "O futuro está sendo escrito agora...";
const typingElement = document.createElement("p");
typingElement.classList.add("typing");
document.querySelector("header").appendChild(typingElement);

let index = 0;
function typingEffect() {
    if (index < texto.length) {
        typingElement.textContent += texto.charAt(index);
        index++;
        setTimeout(typingEffect, 80);
    }
}
typingEffect();

// ----------------------------------------------
// 2. MODO DARK / LIGHT
// ----------------------------------------------
const btnModo = document.createElement("button");
btnModo.textContent = "Alternar Tema";
btnModo.classList.add("btnModo");
document.body.appendChild(btnModo);

let dark = true;

btnModo.addEventListener("click", () => {
    dark = !dark;
    document.body.classList.toggle("light");

    btnModo.textContent = dark ? "Tema Claro" : "Tema Escuro";
});

// ----------------------------------------------
// 3. BOTÃO VOLTAR AO TOPO
// ----------------------------------------------
const btnTopo = document.createElement("button");
btnTopo.textContent = "↑";
btnTopo.classList.add("btnTopo");
document.body.appendChild(btnTopo);

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        btnTopo.style.display = "block";
    } else {
        btnTopo.style.display = "none";
    }
});

btnTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ----------------------------------------------
// 4. ANIMAÇÃO DOS CARDS AO ROLAR A PÁGINA
// ----------------------------------------------
const cards = document.querySelectorAll(".card");
function animarCards() {
    cards.forEach(card => {
        const pos = card.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            card.classList.add("aparecer");
        }
    });
}
window.addEventListener("scroll", animarCards);

// ----------------------------------------------
// 5. GERADOR DE PREVISÕES FUTURISTAS (IA FAKE)
// ----------------------------------------------
const previsoes = [
    "Em 2032, 70% das casas terão assistentes de IA avançados.",
    "A IA dominará diagnósticos médicos até 2040.",
    "Robôs autônomos estarão presentes em 90% das indústrias em 2035.",
    "A internet holográfica surgirá em 2048.",
    "Cidades totalmente autônomas serão comuns em 2050."
];

const btnPrevisao = document.createElement("button");
btnPrevisao.textContent = "Gerar Previsão Futurista";
btnPrevisao.classList.add("btnPrevisao");

document.querySelector("#futuro").appendChild(btnPrevisao);

const textoPrevisao = document.createElement("p");
textoPrevisao.id = "textoPrevisao";
document.querySelector("#futuro").appendChild(textoPrevisao);

btnPrevisao.addEventListener("click", () => {
    const aleatoria = previsoes[Math.floor(Math.random() * previsoes.length)];
    textoPrevisao.textContent = aleatoria;
});

// ----------------------------------------------
// EXTRAS: FLAIR FUTURISTA COM ANIMAÇÃO NO FUNDO
// ----------------------------------------------
const fundo = document.createElement("div");
fundo.classList.add("fundoAnimado");
document.body.appendChild(fundo);

// ----------------------------------------------
// MENU MÓVEL COM JS
// ----------------------------------------------
const menuIcon = document.getElementById("menuIcon");
const menuMobile = document.getElementById("menuMobile");
let menuAberto = false;

menuIcon.addEventListener("click", () => {
    menuAberto = !menuAberto;
    menuMobile.classList.toggle("aberto");
    menuIcon.textContent = menuAberto ? "✖" : "☰";
});

// Fechar menu ao clicar num link
document.querySelectorAll(".menu-mobile a").forEach(link => {
    link.addEventListener("click", () => {
        menuMobile.classList.remove("aberto");
        menuIcon.textContent = "☰";
        menuAberto = false;
    });
});
