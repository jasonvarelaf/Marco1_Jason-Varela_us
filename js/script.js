const catalogo = [
  { codigo: "C", nome: "Consulta", preco: 250 },
  { codigo: "P", nome: "Pedido de marcação", preco: 150 },
  { codigo: "D", nome: "Diagnóstico", preco: 600 }
];
const carrinho = [];

function subtotal(preco, quantidade) {
  return preco * quantidade;
}

function calcularDesconto(totalBruto) {
  if (totalBruto >= 1000) {
    return totalBruto * 0.10;
  }
  return 0;
}

// As opções e os cálculos usam os mesmos preços do catálogo.
function preencherServicos() {
  const lista = document.querySelector("#item");
  for (const servico of catalogo) {
    const opcao = document.createElement("option");
    opcao.value = servico.codigo;
    opcao.textContent = servico.nome + " — " + servico.preco + " CVE";
    lista.append(opcao);
  }
}

function mostrarCarrinho() {
  const lista = document.querySelector("#linhas-carrinho");
  lista.textContent = "";
  let totalBruto = 0;

  for (const linha of carrinho) {
    const valor = subtotal(linha.preco, linha.quantidade);
    totalBruto += valor;
    const item = document.createElement("li");
    item.textContent = `${linha.nome}: ${linha.quantidade} × ${linha.preco} CVE = ${valor} CVE`;
    lista.append(item);
  }

  const desconto = calcularDesconto(totalBruto);
  document.querySelector("#vazio").hidden = carrinho.length > 0;
  document.querySelector("#total-bruto").textContent = totalBruto + " CVE";
  document.querySelector("#desconto").textContent = desconto + " CVE";
  document.querySelector("#valor-pagar").textContent = (totalBruto - desconto) + " CVE";
}

// A mesma validação é usada ao submeter e ao corrigir cada campo.
function mensagemErro(campo) {
  const valor = campo.value.trim();
  if (campo.id === "item" && !catalogo.find(servico => servico.codigo === campo.value)) {
    return "Escolha um serviço da lista.";
  }
  if (campo.id === "quantidade") {
    const quantidade = campo.valueAsNumber;
    if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 20) {
      return "Indique um número inteiro entre 1 e 20.";
    }
  }
  if (campo.id === "nome" && valor === "") {
    return "Indique o seu nome.";
  }
  if (campo.id === "email" && !campo.validity.valid) {
    return "Indique um e-mail válido, como nome@exemplo.cv.";
  }
  if (campo.id === "mensagem" && valor === "") {
    return "Escreva a sua mensagem.";
  }
  return "";
}

function validarCampo(campo) {
  const erro = mensagemErro(campo);
  document.querySelector("#erro-" + campo.id).textContent = erro;
  campo.setAttribute("aria-invalid", erro !== "");
  return erro === "";
}

function validarFormulario(formulario) {
  let primeiroInvalido = null;
  for (const campo of formulario.querySelectorAll("[required]")) {
    if (!validarCampo(campo) && primeiroInvalido === null) {
      primeiroInvalido = campo;
    }
  }
  if (primeiroInvalido) {
    primeiroInvalido.focus();
    return false;
  }
  return true;
}

function adicionarServico(evento) {
  evento.preventDefault();
  if (!validarFormulario(evento.currentTarget)) return;

  const codigo = document.querySelector("#item").value;
  const quantidade = Number(document.querySelector("#quantidade").value);
  const servico = catalogo.find(item => item.codigo === codigo);
  // Cada submissão cria uma linha, mesmo que o serviço se repita.
  carrinho.push({ nome: servico.nome, preco: servico.preco, quantidade });
  mostrarCarrinho();
}

function validarContacto(evento) {
  evento.preventDefault();
  if (validarFormulario(evento.currentTarget)) {
    document.querySelector("#estado").textContent = "Dados válidos. Esta demonstração não envia a mensagem.";
  }
}

const orcamento = document.querySelector("#form-orcamento");
const contacto = document.querySelector("#form-contacto");

if (orcamento) {
  preencherServicos();
  mostrarCarrinho();
  orcamento.addEventListener("submit", adicionarServico);
}

if (contacto) {
  contacto.addEventListener("submit", validarContacto);
  contacto.addEventListener("input", function () {
    document.querySelector("#estado").textContent = "";
  });
}

for (const campo of document.querySelectorAll("form [required]")) {
  campo.addEventListener("input", function () {
    if (campo.getAttribute("aria-invalid") === "true") {
      validarCampo(campo);
    }
  });
}
