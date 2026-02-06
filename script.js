
//eu gosto de colocar esse comentarios para eu organizar melhor, pq grande parte eu pesquisei e eu preciso saber para que serve

// mudar o tema
function mudarTema() {
    var body = document.body;
    var botao = document.querySelector('.theme-btn');
    
    if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        botao.textContent = 'MODO ESCURO';
        localStorage.setItem('tema', 'claro');
    } else {
        body.classList.add('dark');
        botao.textContent = 'MODO CLARO';
        localStorage.setItem('tema', 'escuro');
    }
}

// carregar os temas
window.onload = function() {
    var temaSalvo = localStorage.getItem('tema');
    if (temaSalvo === 'escuro') {
        document.body.classList.add('dark');
        document.querySelector('.theme-btn').textContent = 'MODO CLARO';
    }
    
    // carregar as mensagens
    carregarMensagens();
}

// abrir o modal
function abrirModal(titulo) {
    var modal = document.getElementById('meuModal');
    var modalTitulo = document.getElementById('tituloModal');
    modal.style.display = 'block';
    modalTitulo.textContent = titulo;
}

// fechar o modal
function fecharModal() {
    var modal = document.getElementById('meuModal');
    modal.style.display = 'none';
}

// para permitir fechar o modal clicando fora
window.onclick = function(event) {
    var modal = document.getElementById('meuModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// validar o nome para ter so letras
document.getElementById('nome').oninput = function() {
    var valor = this.value;
    this.value = valor.replace(/[0-9]/g, '');
}

// confirmar o email
document.getElementById('email').onblur = function() {
    var email = this.value;
    if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        if (email !== '') {
            alert('Email inválido!');
        }
    }
}

// enviar o formulario
function enviarForm(event) {
    event.preventDefault();
    var nome = document.getElementById('nome').value;
    var email = document.getElementById('email').value;
    var mensagem = document.getElementById('mensagem').value;
    
    // para poder pegar mensagens antigas
    var mensagensAntigas = localStorage.getItem('mensagens');
    var todasMensagens = [];
    
    if (mensagensAntigas) {
        todasMensagens = JSON.parse(mensagensAntigas);
    }
    
    // adicionar mensagens
    var novaMensagem = {
        nome: nome,
        email: email,
        mensagem: mensagem,
        data: new Date().toLocaleString()
    };
    
    todasMensagens.push(novaMensagem);
    
    // para armazenar no localstorage
    localStorage.setItem('mensagens', JSON.stringify(todasMensagens));
    
    alert('Mensagem enviada e salva!\nNome: ' + nome + '\nEmail: ' + email);
    
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('mensagem').value = '';
    
    // atualizar
    carregarMensagens();
}

// carregar e mostrar as mensagens
function carregarMensagens() {
    var mensagensSalvas = localStorage.getItem('mensagens');
    
    if (mensagensSalvas) {
        var mensagens = JSON.parse(mensagensSalvas);
        console.log('Mensagens salvas:', mensagens);
    }
}

// função para limpar as mensagens do localstorage pelo console
function limparMensagens() {
    localStorage.removeItem('mensagens');
    alert('Todas as mensagens foram apagadas!');
}

// é ora ter um scroll suave
var links = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < links.length; i++) {
    links[i].onclick = function(e) {
        e.preventDefault();
        var destino = this.getAttribute('href');
        var elemento = document.querySelector(destino);
        if (elemento) {
            elemento.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// a animação ao rolar
window.onscroll = function() {
    var skills = document.querySelectorAll('.skill');
    var projetos = document.querySelectorAll('.projeto');
    
    for (var i = 0; i < skills.length; i++) {
        var posicao = skills[i].getBoundingClientRect();
        if (posicao.top < window.innerHeight) {
            skills[i].style.opacity = '1';
            skills[i].style.transform = 'translateY(0)';
        }
    }
    
    for (var j = 0; j < projetos.length; j++) {
        var posicao2 = projetos[j].getBoundingClientRect();
        if (posicao2.top < window.innerHeight) {
            projetos[j].style.opacity = '1';
            projetos[j].style.transform = 'scale(1)';
        }
    }
}

// preparar a animação
var todosSkills = document.querySelectorAll('.skill');
for (var x = 0; x < todosSkills.length; x++) {
    todosSkills[x].style.opacity = '0';
    todosSkills[x].style.transform = 'translateY(30px)';
    todosSkills[x].style.transition = 'all 0.6s';
}

var todosProjetos = document.querySelectorAll('.projeto');
for (var y = 0; y < todosProjetos.length; y++) {
    todosProjetos[y].style.opacity = '0';
    todosProjetos[y].style.transform = 'scale(0.9)';
    todosProjetos[y].style.transition = 'all 0.6s';
}


// é o efeito parallax ao rolar a pagina
window.addEventListener('scroll', function() {
    var scrolled = window.pageYOffset;
    var EUText = document.querySelector('.EUtext');
    var EUFoto = document.querySelector('.EU-foto');
    
    if (EUText) {
        EUText.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
    }
    if (EUFoto) {
        EUFoto.style.transform = 'translateY(' + (scrolled * 0.15) + 'px)';
    }
});


var titulo = document.querySelector('.EU-text h1');
var textoCompleto = 'GABRIEL ALMEIDA';
var textoAtual = '';
var indice = 0;

function digitarTexto() {
    if (indice < textoCompleto.length) {
        textoAtual = textoAtual + textoCompleto.charAt(indice);
        titulo.textContent = textoAtual;
        indice++;
        setTimeout(digitarTexto, 150);
    }
}

// é pra iniciar os efeitos ao carregar as paginas
setTimeout(function() {
    titulo.textContent = '';
    digitarTexto();
}, 500);