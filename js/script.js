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
   Se usar outro domínio além de formspree.io, atualize também
   a diretiva connect-src / form-action na CSP em index.html.
   Se ficar vazio, a página funciona em MODO DEMONSTRAÇÃO
   (simula o envio sem guardar os dados).
   Para testar a falha de envio (teste T06), abra a página
   com ?falha=1 no final do endereço.
   --------------------------------------------------------- */
const ENDERECO_ENVIO = "";
const WHATSAPP_LOJA = "5551900000000";
const CUPOM_DEMONSTRACAO = ["BEM", "VINDO", "10"].join("");
const TEMPO_LIMITE_ENVIO_MS = 10000;

/* ---------- Menu do celular (RF15 / RF16) ---------- */
const cabecalho = document.querySelector(".cabecalho");
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector("#menu-principal");

function fecharMenu() {
  if (!menu || !botaoMenu) {
    return;
  }
  menu.classList.remove("menu--aberto");
  botaoMenu.setAttribute("aria-expanded", "false");
  botaoMenu.setAttribute("aria-label", "Abrir menu");
}

if (botaoMenu && menu) {
  botaoMenu.addEventListener("click", function () {
    const aberto = menu.classList.toggle("menu--aberto");
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });

  // Fecha o menu ao clicar em um link, clicar fora ou apertar Esc
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", fecharMenu);
  });

  document.addEventListener("click", function (evento) {
    if (
      menu.classList.contains("menu--aberto") &&
      cabecalho &&
      !cabecalho.contains(evento.target)
    ) {
      fecharMenu();
    }
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && menu.classList.contains("menu--aberto")) {
      fecharMenu();
      botaoMenu.focus();
    }
  });

  const mediaDesktop = window.matchMedia("(min-width: 961px)");
  mediaDesktop.addEventListener("change", function (evento) {
    if (evento.matches && menu.classList.contains("menu--aberto")) {
      fecharMenu();
    }
  });
}

/* ---------- Pré-seleção de produto no catálogo ---------- */
const campoProduto = document.querySelector("#produto-interesse");

if (campoProduto) {
  document.querySelectorAll("[data-produto]").forEach(function (link) {
    link.addEventListener("click", function () {
      const produto = link.getAttribute("data-produto") || "";
      campoProduto.value = produto;
    });
  });
}

/* ---------- Formulário ---------- */
const formulario = document.querySelector("#formulario-cupom");
const campoNome = document.querySelector("#nome");
const campoWhatsapp = document.querySelector("#whatsapp");
const campoBairro = document.querySelector("#bairro");
const campoAceite = document.querySelector("#aceite");
const campoHoneypot = document.querySelector("#empresa-site");
const botaoEnviar = document.querySelector("#botao-enviar");
const mensagemFalha = document.querySelector("#mensagem-falha");
const areaFormulario = document.querySelector("#area-formulario");
const confirmacao = document.querySelector("#confirmacao");
const confirmacaoNome = document.querySelector("#confirmacao-nome");
const confirmacaoCupom = document.querySelector("#confirmacao-cupom");
const confirmacaoWhatsapp = document.querySelector("#confirmacao-whatsapp");
const avisoDemo = document.querySelector("#aviso-demo");
const botaoNovoCadastro = document.querySelector("#botao-novo-cadastro");

/** Remove caracteres não numéricos e retira o DDI 55 quando colado. */
function normalizarWhatsapp(valor) {
  let digitos = valor.replace(/\D/g, "");
  if (digitos.length >= 12 && digitos.startsWith("55")) {
    digitos = digitos.slice(2);
  }
  return digitos.slice(0, 11);
}

/** Formata 10 ou 11 dígitos como (DD) 0000-0000 ou (DD) 00000-0000. */
function formatarWhatsapp(digitos) {
  if (digitos.length <= 2) {
    return digitos;
  }
  if (digitos.length <= 7) {
    return "(" + digitos.slice(0, 2) + ") " + digitos.slice(2);
  }
  const meio = digitos.length === 11 ? 7 : 6;
  return "(" + digitos.slice(0, 2) + ") " + digitos.slice(2, meio) + "-" + digitos.slice(meio);
}

/** Calcula a posição do cursor após formatar preservando o número de dígitos à esquerda. */
function calcularPosicaoCursor(textoFormatado, digitosAntes) {
  if (digitosAntes <= 0) {
    return 0;
  }
  let vistos = 0;
  for (let i = 0; i < textoFormatado.length; i++) {
    if (/\d/.test(textoFormatado[i])) {
      vistos++;
      if (vistos === digitosAntes) {
        return i + 1;
      }
    }
  }
  return textoFormatado.length;
}

// Mostra ou limpa a mensagem de erro de um campo
function mostrarErro(campo, mensagem) {
  const erro = document.querySelector("#erro-" + campo.id);
  if (erro) {
    erro.textContent = mensagem;
  }
  campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
}

// Regras de validação (RF07)
// Aceita letras, espaços, apóstrofo, hífen e ponto de abreviação (ex.: "Juliana E. Neumann")
const REGEX_NOME = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ\s'.-]{1,}$/;
const REGEX_WHATSAPP_BR = /^(?:1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])(?:9\d{8}|[2-5]\d{7})$/;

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
  const letras = nome.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || [];
  if (!REGEX_NOME.test(nome) || letras.length < 2) {
    mostrarErro(campoNome, "Informe um nome válido (use letras).");
    return false;
  }
  mostrarErro(campoNome, "");
  return true;
}

function validarWhatsapp() {
  const numeros = normalizarWhatsapp(campoWhatsapp.value);
  if (numeros === "") {
    mostrarErro(campoWhatsapp, "Informe seu WhatsApp com DDD.");
    return false;
  }
  if (!REGEX_WHATSAPP_BR.test(numeros)) {
    mostrarErro(campoWhatsapp, "Número inválido. Use DDD válido + número, ex.: (51) 90000-0000.");
    return false;
  }
  mostrarErro(campoWhatsapp, "");
  return true;
}

function validarBairro() {
  const bairro = campoBairro.value.trim();
  if (bairro.length < 2) {
    mostrarErro(campoBairro, "Informe seu bairro.");
    return false;
  }
  if (!/[A-Za-zÀ-ÖØ-öø-ÿ]/.test(bairro)) {
    mostrarErro(campoBairro, "Informe um bairro válido.");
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

// Envia os dados para o serviço configurado (RF17)
function enviarDados(dados) {
  if (campoHoneypot && campoHoneypot.value.trim() !== "") {
    return Promise.resolve({ demo: true, cupom: CUPOM_DEMONSTRACAO });
  }

  const simularFalha = new URLSearchParams(window.location.search).get("falha") === "1";

  if (ENDERECO_ENVIO === "") {
    // MODO DEMONSTRAÇÃO: espera 1 segundo e responde
    return new Promise(function (resolver, rejeitar) {
      setTimeout(function () {
        if (simularFalha) {
          rejeitar(new Error("Falha simulada"));
        } else {
          resolver({ demo: true, cupom: CUPOM_DEMONSTRACAO });
        }
      }, 1000);
    });
  }

  const controlador = new AbortController();
  const temporizador = setTimeout(function () {
    controlador.abort();
  }, TEMPO_LIMITE_ENVIO_MS);

  return fetch(ENDERECO_ENVIO, {
    method: "POST",
    headers: { "Accept": "application/json" },
    body: dados,
    signal: controlador.signal
  })
    .then(function (resposta) {
      if (!resposta.ok) {
        throw new Error("Serviço respondeu com erro");
      }
      return resposta.json().catch(function () {
        return {};
      });
    })
    .then(function (json) {
      const cupomServidor =
        json && typeof json.cupom === "string" && json.cupom.trim() !== ""
          ? json.cupom.trim()
          : CUPOM_DEMONSTRACAO;
      return { demo: false, cupom: cupomServidor };
    })
    .finally(function () {
      clearTimeout(temporizador);
    });
}

function exibirConfirmacao(resultado) {
  if (confirmacaoNome) {
    confirmacaoNome.textContent = campoNome.value.trim().split(/\s+/)[0];
  }

  if (confirmacaoCupom) {
    confirmacaoCupom.textContent = resultado.cupom;
    const asterisco = document.createElement("span");
    asterisco.setAttribute("aria-hidden", "true");
    asterisco.textContent = "*";
    confirmacaoCupom.appendChild(asterisco);
    confirmacaoCupom.setAttribute("aria-label", "Código do cupom: " + resultado.cupom);
  }

  if (confirmacaoWhatsapp) {
    const produtoTexto =
      campoProduto && campoProduto.value
        ? " Tenho interesse no " + campoProduto.value + "."
        : "";
    const mensagemWhatsApp =
      "Olá! Acabei de me cadastrar e quero usar o cupom " +
      resultado.cupom +
      "." +
      produtoTexto;
    confirmacaoWhatsapp.href =
      "https://wa.me/" + WHATSAPP_LOJA + "?text=" + encodeURIComponent(mensagemWhatsApp);
  }

  if (avisoDemo) {
    avisoDemo.hidden = !resultado.demo;
  }

  areaFormulario.hidden = true;
  confirmacao.hidden = false;
  confirmacao.focus();
}

if (
  formulario &&
  campoNome &&
  campoWhatsapp &&
  campoBairro &&
  campoAceite &&
  botaoEnviar &&
  mensagemFalha &&
  areaFormulario &&
  confirmacao
) {
  // Máscara do WhatsApp com preservação de cursor e remoção de DDI 55
  campoWhatsapp.addEventListener("input", function () {
    const valorOriginal = campoWhatsapp.value;
    const posOriginal =
      typeof campoWhatsapp.selectionStart === "number"
        ? campoWhatsapp.selectionStart
        : valorOriginal.length;
    const digitosAntes = normalizarWhatsapp(valorOriginal.slice(0, posOriginal)).length;
    const digitos = normalizarWhatsapp(valorOriginal);
    const formatado = formatarWhatsapp(digitos);

    campoWhatsapp.value = formatado;
    if (document.activeElement === campoWhatsapp && typeof campoWhatsapp.setSelectionRange === "function") {
      const novaPos =
        posOriginal === valorOriginal.length
          ? formatado.length
          : calcularPosicaoCursor(formatado, digitosAntes);
      campoWhatsapp.setSelectionRange(novaPos, novaPos);
    }
  });

  // Valida ao sair de cada campo
  campoNome.addEventListener("blur", validarNome);
  campoWhatsapp.addEventListener("blur", validarWhatsapp);
  campoBairro.addEventListener("blur", validarBairro);
  campoAceite.addEventListener("change", validarAceite);

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensagemFalha.hidden = true;

    const nomeOk = validarNome();
    const whatsOk = validarWhatsapp();
    const bairroOk = validarBairro();
    const aceiteOk = validarAceite();

    if (!nomeOk || !whatsOk || !bairroOk || !aceiteOk) {
      const primeiroErro = formulario.querySelector('[aria-invalid="true"]');
      if (primeiroErro) {
        primeiroErro.focus();
      }
      return;
    }

    const dados = new FormData(formulario);
    dados.set("whatsapp_limpo", normalizarWhatsapp(campoWhatsapp.value));
    dados.set("aceite_privacidade", "Sim");

    botaoEnviar.disabled = true;
    botaoEnviar.textContent = "Enviando...";

    enviarDados(dados)
      .then(exibirConfirmacao)
      .catch(function () {
        mensagemFalha.hidden = false;
      })
      .finally(function () {
        botaoEnviar.disabled = false;
        botaoEnviar.textContent = "Enviar";
      });
  });

  if (botaoNovoCadastro) {
    botaoNovoCadastro.addEventListener("click", function () {
      formulario.reset();
      [campoNome, campoWhatsapp, campoBairro, campoAceite].forEach(function (campo) {
        mostrarErro(campo, "");
      });
      mensagemFalha.hidden = true;
      confirmacao.hidden = true;
      areaFormulario.hidden = false;
      campoNome.focus();
    });
  }
}

/* =========================================================
   EFEITOS VISUAIS (marquee, scroll reveal e parallax)
   Somente aparência: não alteram o funcionamento da página.
   ========================================================= */
const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Marquee: velocidade e direção pelos atributos data-* ---------- */
document.querySelectorAll(".faixa").forEach(function (faixa) {
  const segundos = parseFloat(faixa.getAttribute("data-velocidade"));
  if (segundos > 0) {
    faixa.style.setProperty("--faixa-duracao", segundos + "s");
  }
  if (faixa.getAttribute("data-direcao") === "direita") {
    faixa.style.setProperty("--faixa-sentido", "reverse");
  }
});

/* ---------- Scroll reveal ---------- */
(function iniciarRevelacao() {
  // Sem suporte ou com movimento reduzido, nada é escondido.
  if (reduzirMovimento.matches || !("IntersectionObserver" in window)) {
    return;
  }

  const ATRASO_POR_ITEM_MS = 90;
  const ATRASO_MAXIMO_MS = 360;
  const alvos = [];

  function adicionar(elemento, atraso) {
    if (!elemento || elemento.closest(".confirmacao") || elemento.closest("#area-formulario")) {
      return;
    }
    elemento.classList.add("revelar");
    if (atraso) {
      elemento.style.setProperty("--atraso", atraso + "ms");
    }
    alvos.push(elemento);
  }

  // Títulos e subtítulos de seção
  document.querySelectorAll(".secao__titulo, .secao__subtitulo").forEach(function (el) {
    adicionar(el, 0);
  });

  // Cards das grades e perguntas frequentes aparecem em cascata
  document.querySelectorAll(".grade, .faq").forEach(function (grupo) {
    Array.prototype.forEach.call(grupo.children, function (item, indice) {
      adicionar(item, Math.min(indice * ATRASO_POR_ITEM_MS, ATRASO_MAXIMO_MS));
    });
  });

  // Blocos isolados
  document.querySelectorAll(".tabela-rolagem, .localizacao__mapa, .localizacao__dados").forEach(function (el) {
    adicionar(el, el.classList.contains("localizacao__dados") ? ATRASO_POR_ITEM_MS : 0);
  });

  // Ao terminar a entrada, devolve o elemento ao estado normal (hover volta a funcionar)
  function finalizar(elemento) {
    elemento.classList.remove("revelar", "revelado");
    elemento.style.removeProperty("--atraso");
  }

  const pendentes = new Set(alvos);

  function revelar(elemento) {
    if (!pendentes.has(elemento)) {
      return;
    }
    pendentes.delete(elemento);
    observador.unobserve(elemento);
    elemento.classList.add("revelado");

    const atraso = parseFloat(elemento.style.getPropertyValue("--atraso")) || 0;
    let finalizado = false;
    function concluir() {
      if (!finalizado) {
        finalizado = true;
        finalizar(elemento);
      }
    }
    elemento.addEventListener("transitionend", function aoTerminar(evento) {
      if (evento.target === elemento && evento.propertyName === "opacity") {
        elemento.removeEventListener("transitionend", aoTerminar);
        concluir();
      }
    });
    // Garantia caso o evento de fim da transição não dispare
    setTimeout(concluir, atraso + 900);
  }

  const observador = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          revelar(entrada.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  alvos.forEach(function (el) {
    observador.observe(el);
  });

  // Garantia para rolagens rápidas (ex.: link do menu que salta seções):
  // revela o que já passou pela tela, para nada ficar escondido.
  let verificacaoAgendada = false;
  function revelarPassados() {
    verificacaoAgendada = false;
    pendentes.forEach(function (elemento) {
      if (elemento.getBoundingClientRect().top < window.innerHeight) {
        revelar(elemento);
      }
    });
    if (pendentes.size === 0) {
      window.removeEventListener("scroll", agendarVerificacao);
    }
  }
  function agendarVerificacao() {
    if (!verificacaoAgendada) {
      verificacaoAgendada = true;
      window.requestAnimationFrame(revelarPassados);
    }
  }
  window.addEventListener("scroll", agendarVerificacao, { passive: true });
})();

/* ---------- Parallax no banner (só em telas grandes com mouse) ---------- */
(function iniciarParallax() {
  const banner = document.querySelector(".banner");
  if (!banner) {
    return;
  }

  const telaGrande = window.matchMedia("(min-width: 961px) and (hover: hover)");
  let agendado = false;
  let bannerVisivel = true;

  function limpar() {
    banner.style.removeProperty("--parallax-imagem");
    banner.style.removeProperty("--parallax-fundo");
  }

  function atualizar() {
    agendado = false;
    if (reduzirMovimento.matches || !telaGrande.matches) {
      limpar();
      return;
    }
    const deslocamento = Math.min(window.scrollY, banner.offsetHeight);
    banner.style.setProperty("--parallax-imagem", (deslocamento * 0.12).toFixed(1) + "px");
    banner.style.setProperty("--parallax-fundo", (deslocamento * 0.3).toFixed(1) + "px");
  }

  function agendar() {
    if (!agendado && bannerVisivel) {
      agendado = true;
      window.requestAnimationFrame(atualizar);
    }
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entradas) {
      bannerVisivel = entradas[0].isIntersecting;
      if (bannerVisivel) {
        agendar();
      }
    }).observe(banner);
  }

  window.addEventListener("scroll", agendar, { passive: true });
  [telaGrande, reduzirMovimento].forEach(function (consulta) {
    if (typeof consulta.addEventListener === "function") {
      consulta.addEventListener("change", agendar);
    }
  });
  agendar();
})();
