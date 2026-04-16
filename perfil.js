const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

document.getElementById("nome").textContent = "Nome: " + usuario.nome;
document.getElementById("email").textContent = "Email: " + usuario.email;
document.getElementById("pontos").textContent = "Pontos: " + usuario.pontos;

// ranking
usuarios.sort((a, b) => b.pontos - a.pontos);

console.log("Ranking:");
usuarios.forEach((u, index) => {
    console.log(`${index + 1}º - ${u.nome}: ${u.pontos} pontos`);
});

function voltar() {
    window.location.href = "jogo.html";
}