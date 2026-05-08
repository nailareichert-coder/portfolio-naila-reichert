// Menu responsivo

const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('aberto');
    hamburger.classList.toggle('aberto');
});

document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('aberto');
        hamburger.classList.remove('aberto');
    });
});


// Marca o link correspondente à seção visível na tela
const secoes = document.querySelectorAll('.section');
const linksNav = document.querySelectorAll('.nav-link');

const observerOpcoes = {
    root: null,
    rootMargin: '-60px 0px -40% 0px',
    threshold: 0.1
};

const observer = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            linksNav.forEach(function (link) {
                link.classList.remove('ativo');
            });

            const idSecao = entrada.target.getAttribute('id');
            const linkAtivo = document.querySelector('.nav-link[href="#' + idSecao + '"]');
            if (linkAtivo) {
                linkAtivo.classList.add('ativo');
            }
        }
    });
}, observerOpcoes);

secoes.forEach(function (secao) {
    observer.observe(secao);
});


// Alternância de tema claro e escuro
const btnTema = document.getElementById('themeToggle');

const temaSalvo = localStorage.getItem('tema');
if (temaSalvo === 'dark') {
    document.body.classList.add('dark');
    btnTema.textContent = '🌙';
}

btnTema.addEventListener('click', function () {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        btnTema.textContent = '🌙';
        localStorage.setItem('tema', 'dark');
    } else {
        btnTema.textContent = '☀️';
        localStorage.setItem('tema', 'light');
    }
});


// Validação do formulário de contato

const formulario = document.getElementById('contactForm');

formulario.addEventListener('submit', function (evento) {
    // Impede o comportamento padrão de recarregar a página
    evento.preventDefault();

    const nome     = document.getElementById('nome');
    const email    = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');

    const erroNome     = document.getElementById('erroNome');
    const erroEmail    = document.getElementById('erroEmail');
    const erroMensagem = document.getElementById('erroMensagem');

    limparErros([nome, email, mensagem], [erroNome, erroEmail, erroMensagem]);

    let formularioValido = true;

    if (nome.value.trim() === '') {
        exibirErro(nome, erroNome, 'Por favor, informe seu nome.');
        formularioValido = false;
    }

    // Verifica se está preenchido e se tem formato válido (usuario@dominio.com)
    if (email.value.trim() === '') {
        exibirErro(email, erroEmail, 'Por favor, informe seu e-mail.');
        formularioValido = false;
    } else if (!validarEmail(email.value.trim())) {
        exibirErro(email, erroEmail, 'Informe um e-mail válido (ex: usuario@dominio.com).');
        formularioValido = false;
    }

    if (mensagem.value.trim() === '') {
        exibirErro(mensagem, erroMensagem, 'Por favor, escreva sua mensagem.');
        formularioValido = false;
    }

    // Se tudo válido: simula envio e exibe mensagem de confirmação
    if (formularioValido) {
        simularEnvio();
    }
});

function exibirErro(campo, elemento, mensagem) {
    campo.classList.add('invalido');
    elemento.textContent = mensagem;
}

function limparErros(campos, erros) {
    campos.forEach(function (campo) {
        campo.classList.remove('invalido');
    });
    erros.forEach(function (erro) {
        erro.textContent = '';
    });
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Simulação de envio do formulário
function simularEnvio() {
    // Limpa todos os campos após o "envio"
    document.getElementById('nome').value     = '';
    document.getElementById('email').value    = '';
    document.getElementById('mensagem').value = '';

    const modal = document.getElementById('modal');
    modal.classList.add('visivel');
}

document.getElementById('fecharModal').addEventListener('click', function () {
    document.getElementById('modal').classList.remove('visivel');
});

document.getElementById('modal').addEventListener('click', function (evento) {
    if (evento.target === this) {
        this.classList.remove('visivel');
    }
});
