function trocaPaginas() {

    let cargo = document.getElementById("cargo").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("pMensagem");

    mensagem.innerHTML = "";

    // Nenhum cargo selecionado
    if (cargo === "") {
        mensagem.innerHTML = "Selecione o cargo!";
    }

    // Vendedor
    else if (cargo === "vendas" && senha === "123") {
        alert("Bem-vindo, vendedor!");
        window.location.href = "vendas.html";
    }

    // Estoquista
    else if (cargo === "estoquista" && senha === "456") {
        alert("Bem-vindo, estoquista!");
        window.location.href = "estoque.html";
    }

    // Administrativo
    else if (cargo === "administrativo" && senha === "789") {
        alert("Bem-vindo, administrativo!");
        window.location.href = "administrativo.html";
    }

    // Erro
    else {
        mensagem.innerHTML = "Cargo ou senha inválidos!";
    }
}
