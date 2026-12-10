// Animação ao rolar a página
// Primeiro, coloca a classe "revelar" em todas as seções
const secoes = document.querySelectorAll("section");
secoes.forEach(function (secao) {
  secao.classList.add("revelar");
});

// Depois, observa quando cada seção aparece na tela
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

secoes.forEach(function (secao) {
  observador.observe(secao);
});

// Montador de pedido para o WhatsApp
const servico = document.getElementById("servico");
const extraBusca = document.getElementById("extra-busca");
const extraWhatsapp = document.getElementById("extra-whatsapp");
const descricao = document.getElementById("descricao");
const previa = document.getElementById("previa");
const botaoWhatsapp = document.getElementById("botao-whatsapp");

function atualizarPedido() {
  const extras = [];
  if (extraBusca.checked) {
    extras.push("Busca e filtros");
  }
  if (extraWhatsapp.checked) {
    extras.push("Botão de WhatsApp");
  }

  const textoExtras = extras.length > 0 ? " | Extras: " + extras.join(", ") : "";
  previa.textContent = "Serviço: " + servico.value + textoExtras;

  let mensagem = "Olá, Walison! Quero pedir um serviço.\n";
  mensagem += "Serviço: " + servico.value + "\n";
  if (extras.length > 0) {
    mensagem += "Extras: " + extras.join(", ") + "\n";
  }
  if (descricao.value.trim() !== "") {
    mensagem += "Descrição: " + descricao.value.trim();
  }

  botaoWhatsapp.href = "https://wa.me/5547996412218?text=" + encodeURIComponent(mensagem);
}

servico.addEventListener("change", atualizarPedido);
extraBusca.addEventListener("change", atualizarPedido);
extraWhatsapp.addEventListener("change", atualizarPedido);
descricao.addEventListener("input", atualizarPedido);

atualizarPedido();