async function carregarUsuarios() {
  const resposta = await fetch("http://localhost:3000/users");
  const dados = await resposta.json();

  const div = document.getElementById("users");
  div.innerHTML = "<h2>Usuários cadastrados</h2>" +
    dados.map(u => `<p>${u.name} joga ${u.game}</p>`).join("");
}

carregarUsuarios();