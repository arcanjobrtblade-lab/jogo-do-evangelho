// ===== ELEMENTOS =====
const cadastroBox = document.getElementById('cadastroBox');
const loginBox = document.getElementById('loginBox');
const appBox = document.getElementById('appBox');

// ===== CADASTRO =====
function cadastrar() {
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    if (!nome || !email || !senha) {
        alert("Preencha todos os campos!");
        return;
    }

    const user = { nome, email, senha };

    localStorage.setItem('user', JSON.stringify(user));

    alert('Cadastro realizado! ✅');

    cadastroBox.classList.add('hidden');
    loginBox.classList.remove('hidden');
}

// ===== MOSTRAR LOGIN =====
function mostrarLogin() {
    cadastroBox.classList.add('hidden');
    loginBox.classList.remove('hidden');
}

// ===== LOGIN =====
function login() {
    const email = document.getElementById('loginEmail').value;
    const senha = document.getElementById('loginSenha').value;

    const user = JSON.parse(localStorage.getItem('user'));

    if (user && user.email === email && user.senha === senha) {
        loginBox.classList.add('hidden');
        appBox.classList.remove('hidden');

        mostrarUsuario(); // 👈 CHAMA A FUNÇÃO AQUI
    } else {
        alert('Erro no login');
    }
}

// ===== MOSTRAR NOME =====
function mostrarUsuario() {
    const user = JSON.parse(localStorage.getItem('user'));
    const welcome = document.getElementById('welcome');

    if (user && welcome) {
        welcome.innerText = "Bem-vindo, " + user.nome;
    }
}

// ===== LOGOUT =====
function logout() {
    appBox.classList.add('hidden');
    loginBox.classList.remove('hidden');
}

// ===== AUTO LOGIN =====
window.onload = () => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (user) {
        cadastroBox.classList.add('hidden');
        loginBox.classList.add('hidden');
        appBox.classList.remove('hidden');

        mostrarUsuario();
    }

    iniciarSlider();
};

// ===== SLIDER =====
let index = 0;
let items = [];

function iniciarSlider() {
    items = document.querySelectorAll('.item');
    showSlide();
}

function showSlide() {
    items.forEach((item, i) => {
        item.classList.remove('active');
        if (i === index) item.classList.add('active');
    });
}

function next() {
    index = (index + 1) % items.length;
    showSlide();
}

function prev() {
    index = (index - 1 + items.length) % items.length;
    showSlide();
}