// FUNÇÃO PARA SORTEAR NUMERO
function sorteioNumero() { 
    let resultado = document.getElementById('resultado');
    // Math.random() gera um quebrado entre 0 e 0.999...
    // Multiplicando por 100, vira algo entre 0 e 99.999...
    // Math.floor() arredonda para baixo (0 a 99)
    // Somando 1, o resultado final fica entre 1 e 100! 
    let numeroAleatorio = Math.floor(Math.random() * 100) + 1;
    
    // Joga o número dentro da mesma caixinha na tela!
    document.getElementById("resultado").innerText = numeroAleatorio;
    // mostra a caixinha
    document.querySelector('.container-resultado').style.display = 'block';

}

// função para modo noturno
function toggleDarkMode() {
    document.body.classList.add("com-transicao");
    document.body.classList.toggle("dark-mode");
    
    let botao = document.getElementById("btn-noturno");   

    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; 
        localStorage.setItem("modoEscuro", "ativado");
    } else {
        botao.innerText = "🌙"; 
        localStorage.setItem("modoEscuro", "desativado");
        
    }
}

// Faz o navegador lembrar se estava com o  modo noturno ativado quando saiu da pagina.
if (localStorage.getItem("modoEscuro") === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️";
}