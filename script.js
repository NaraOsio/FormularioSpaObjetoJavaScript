let contatos = [];

function Home() {
  return (
    "<h1>Naralimp</h1>" +
    "<p>Material de Limpeza</p>"
  );
}

function Sobre() {
  return (
    "<h1>Sobre</h1>" +
    "<p>NaraLimp praticidade e confiança, oferecendo soluções de limpeza que fazem a diferença</p>"
  );
}

function FormContato() {
  return (
    "<h1>Contatos</h1>" +
    '<form id="formContato">' +
      '<input type="text" id="nome" placeholder="Nome" required>' +
      '<input type="email" id="email" placeholder="Email" required>' +
      '<input type="tel" id="telefone" placeholder="Telefone" required>' +
      '<button type="submit">Salvar</button>' +
    '</form>' +
    '<div id="lista-contatos"></div>'
  );
}

function TabelaContatos() {
  if (contatos.length === 0) {
    return "<p>Nenhum contato cadastrado ainda.</p>";
  }

  let linhas = contatos.map(function(c) {
    return (
      "<tr>" +
        "<td>" + c.nome + "</td>" +
        "<td>" + c.email + "</td>" +
        "<td>" + c.telefone + "</td>" +
      "</tr>"
    );
  }).join("");

  return (
    "<table>" +
      "<tr>" +
        "<th>Nome</th>" +
        "<th>Email</th>" +
        "<th>Telefone</th>" +
      "</tr>" +
      linhas +
    "</table>"
  );
}

function navigate(page) {
  const app = document.getElementById('app');
  if (page === 'home') app.innerHTML = Home();
  if (page === 'sobre') app.innerHTML = Sobre();
  if (page === 'contatos') {
    app.innerHTML = FormContato();
    document.getElementById('formContato').addEventListener('submit', addContato);
    renderTabela();
  }
}

function addContato(event) {
  event.preventDefault();

  let contato = {
    nome: document.getElementById('nome').value,
    email: document.getElementById('email').value,
    telefone: document.getElementById('telefone').value
  };

  contatos.push(contato);

  event.target.reset();
  renderTabela();
}

function renderTabela() {
  const lista = document.getElementById('lista-contatos');
  if (lista) lista.innerHTML = TabelaContatos();
}

navigate('home');
