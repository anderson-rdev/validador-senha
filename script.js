document.addEventListener("DOMContentLoaded", function() {
    var nome = document.getElementById("nome").value;
    var senha = document.getElementById("senha").value;

    if (nome === "admin" && senha === "1234") {
        alert("Login bem-sucedido!");
    } 
    if (senha == "1234" && nome != "admin") {
        alert("Nome de usuário incorreto!");
    } else {
        alert("Senha incorreta!");
    }
});