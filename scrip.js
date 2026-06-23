// Função que faz a mensagem aparecer e desaparecer ao clicar no botão
function mostrarCuriosidade() {
    var caixaMensagem = document.getElementById("mensagem-surpresa");
    
    if (caixaMensagem.style.display === "block") {
        caixaMensagem.style.display = "none";
    } else {
        caixaMensagem.style.display = "block";
    }
}
