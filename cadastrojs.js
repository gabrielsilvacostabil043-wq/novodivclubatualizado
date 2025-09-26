let desejoDoUsuario = confirm("Deseja continuar o cadastro?");

if (desejoDoUsuario) {
    alert("Cadastro em processo.");
    // Redireciona para a tela de cadastro
} else {
    alert("Cadastro cancelado.");
    // Redireciona para a página inicial
    window.location.href = "index.html"; // Verifique se essa página existe
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formId = form.getAttribute("id");

    let url = "";
    let payload = {};

    if (formId === "form-login") {
      const email = document.getElementById("email").value;
      const senha = document.getElementById("senha").value;

      url = "/api/login";
      payload = { email, senha };
    }

    else if (formId === "form-cadastro") {
      const email = document.getElementById("email").value;
      const senha = document.getElementById("senha").value;

      url = "/api/cadastro";
      payload = { email, senha };
    }

    else if (formId === "form-recuperar") {
      const email = document.getElementById("email").value;

      url = "/api/recuperar";
      payload = { email };
    }

    try {
      const resposta = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const resultado = await resposta.json();

      alert(resultado.mensagem || resultado.erro || "Algo deu errado");

    } catch (err) {
      alert("Erro na conexão com o servidor.");
      console.error(err);
    }
  });
});
