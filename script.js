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
}, { threshold: 0 });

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

// Botões "Quero este": já escolhem o serviço no formulário
document.querySelectorAll("[data-servico]").forEach(function (botao) {
  botao.addEventListener("click", function () {
    servico.value = botao.dataset.servico;
    atualizarPedido();
  });
});

// Animação magnética adaptada da barra de navegação da farmácia:
// o item perto do mouse cresce e os vizinhos acompanham, com mola.
(function () {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var grupos = [
    ".links a",
    ".chamada .botao",
    ".dores a",
    "#servicos article",
    ".quero",
    "#projetos li a",
    ".tecnologias li",
    "#duvidas details"
  ];

  grupos.forEach(function (seletor) {
    var itens = Array.prototype.slice.call(document.querySelectorAll(seletor));
    itens.forEach(function (item) { item.classList.add("magnetico"); });

    itens.forEach(function (item) {
      item.addEventListener("pointermove", function (e) {
        var r = item.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        itens.forEach(function (outro) {
          var ro = outro.getBoundingClientRect();
          var dist = Math.hypot(e.clientX - (ro.left + ro.width / 2), e.clientY - (ro.top + ro.height / 2));
          var forca = Math.max(0, 1 - dist / 260);
          var escala = 1 + forca * 0.07;
          outro.style.setProperty("--ms", escala.toFixed(3));
          if (outro === item) {
            outro.style.setProperty("--mx", (dx * 6).toFixed(1) + "px");
            outro.style.setProperty("--my", (dy * 5 - 2).toFixed(1) + "px");
          }
        });
      });
      item.addEventListener("pointerleave", function () {
        itens.forEach(function (outro) {
          outro.style.setProperty("--ms", "1");
          outro.style.setProperty("--mx", "0px");
          outro.style.setProperty("--my", "0px");
        });
      });
    });
  });
})();
