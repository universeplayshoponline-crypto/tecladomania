/* =========================================================
   TecladoMania - interações da landing page
   RF07 (validação), RF08 (confirmação/falha), RF09 (cupom),
   RF15 (navegação) e RF17 (envio dos contatos)
   ========================================================= */

/* ---------------------------------------------------------
   CONFIGURAÇÃO DO ENVIO (RF17)
   Para receber os contatos de verdade, crie um formulário
   gratuito no https://formspree.io e cole o endereço aqui,
   por exemplo: "https://formspree.io/f/abcdwxyz".
   Se ficar vazio, a página funciona em MODO DEMONSTRAÇÃO
   (simula o envio sem guardar os dados).
   Para testar a falha de envio (teste T06), abra a página
   com ?falha=1 no final do endereço.
   --------------------------------------------------------- */
const ENDERECO_ENVIO = "";

/* ---------- Menu do celular (RF15 / RF16) ---------- */
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector("#menu-principal");

function fecharMenu() {
  menu.classList.remove("menu--aberto");
  botaoMenu.setAttribute("aria-expanded", "false");
  botaoMenu.setAttribute("aria-label", "Abrir menu");
}

botaoMenu.addEventListener("click", function () {
  const aberto = menu.classList.toggle("menu--aberto");
  botaoMenu.setAttribute("aria-expanded", String(aberto));
  botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

// Fecha o menu ao clicar em um link ou apertar Esc
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", fecharMenu);
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape" && menu.classList.contains("menu--aberto")) {
    fecharMenu();
    botaoMenu.focus();
  }
});

/* ---------- Formulário ---------- */
const formulario = document.querySelector("#formulario-cupom");
const campoNome = document.querySelector("#nome");
const campoWhatsapp = document.querySelector("#whatsapp");
const campoBairro = document.querySelector("#bairro");
const campoAceite = document.querySelector("#aceite");
const botaoEnviar = document.querySelector("#botao-enviar");
const mensagemFalha = document.querySelector("#mensagem-falha");
const areaFormulario = document.querySelector("#area-formulario");
const confirmacao = document.querySelector("#confirmacao");

// Máscara do WhatsApp: (00) 00000-0000
campoWhatsapp.addEventListener("input", function () {
  let numeros = campoWhatsapp.value.replace(/\D/g, "").slice(0, 11);
  let formatado = numeros;

  if (numeros.length > 2) {
    formatado = "(" + numeros.slice(0, 2) + ") " + numeros.slice(2);
  }
  if (numeros.length > 7) {
    const meio = numeros.length === 11 ? 7 : 6;
    formatado = "(" + numeros.slice(0, 2) + ") " + numeros.slice(2, meio) + "-" + numeros.slice(meio);
  }
  campoWhatsapp.value = formatado;
});

// Mostra ou limpa a mensagem de erro de um campo
function mostrarErro(campo, mensagem) {
  const erro = document.querySelector("#erro-" + campo.id);
  erro.textContent = mensagem;
  campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
}

// Regras de validação (RF07)
function validarNome() {
  const nome = campoNome.value.trim();
  if (nome === "") {
    mostrarErro(campoNome, "Informe seu nome.");
    return false;
  }
  if (nome.length < 3) {
    mostrarErro(campoNome, "O nome precisa ter pelo menos 3 caracteres.");
    return false;
  }
  mostrarErro(campoNome, "");
  return true;
}

function validarWhatsapp() {
  const numeros = campoWhatsapp.value.replace(/\D/g, "");
  if (numeros === "") {
    mostrarErro(campoWhatsapp, "Informe seu WhatsApp com DDD.");
    return false;
  }
  // Celular: DDD (11 a 99) + 9 + 8 dígitos
  if (!/^[1-9][1-9]9\d{8}$/.test(numeros)) {
    mostrarErro(campoWhatsapp, "Número inválido. Use DDD + celular, ex.: (51) 90000-0000.");
    return false;
  }
  mostrarErro(campoWhatsapp, "");
  return true;
}

function validarBairro() {
  if (campoBairro.value.trim().length < 2) {
    mostrarErro(campoBairro, "Informe seu bairro.");
    return false;
  }
  mostrarErro(campoBairro, "");
  return true;
}

function validarAceite() {
  if (!campoAceite.checked) {
    mostrarErro(campoAceite, "Você precisa aceitar o aviso de privacidade.");
    return false;
  }
  mostrarErro(campoAceite, "");
  return true;
}

// Valida ao sair de cada campo
campoNome.addEventListener("blur", validarNome);
campoWhatsapp.addEventListener("blur", validarWhatsapp);
campoBairro.addEventListener("blur", validarBairro);
campoAceite.addEventListener("change", validarAceite);

// Envia os dados para o serviço configurado (RF17)
function enviarDados(dados) {
  const simularFalha = new URLSearchParams(window.location.search).get("falha") === "1";

  if (ENDERECO_ENVIO === "") {
    // MODO DEMONSTRAÇÃO: espera 1 segundo e responde
    return new Promise(function (resolver, rejeitar) {
      setTimeout(function () {
        if (simularFalha) {
          rejeitar(new Error("Falha simulada"));
        } else {
          resolver();
        }
      }, 1000);
    });
  }

  return fetch(ENDERECO_ENVIO, {
    method: "POST",
    headers: { "Accept": "application/json" },
    body: dados
  }).then(function (resposta) {
    if (!resposta.ok) {
      throw new Error("Serviço respondeu com erro");
    }
  });
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mensagemFalha.hidden = true;

  const nomeOk = validarNome();
  const whatsOk = validarWhatsapp();
  const bairroOk = validarBairro();
  const aceiteOk = validarAceite();

  if (!nomeOk || !whatsOk || !bairroOk || !aceiteOk) {
    // Leva o foco ao primeiro campo com erro
    const primeiroErro = formulario.querySelector('[aria-invalid="true"]');
    if (primeiroErro) {
      primeiroErro.focus();
    }
    return;
  }

  botaoEnviar.disabled = true;
  botaoEnviar.textContent = "Enviando...";

  enviarDados(new FormData(formulario))
    .then(function () {
      // RF08: confirmação só depois que o envio foi aceito
      document.querySelector("#confirmacao-nome").textContent = campoNome.value.trim().split(" ")[0];
      areaFormulario.hidden = true;
      confirmacao.hidden = false;
      confirmacao.focus();
    })
    .catch(function () {
      // RF08: avisa a falha e orienta a tentar de novo ou usar o WhatsApp
      mensagemFalha.hidden = false;
    })
    .finally(function () {
      botaoEnviar.disabled = false;
      botaoEnviar.textContent = "Enviar";
    });
});
