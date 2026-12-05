# TecladoMania – Landing page (Projeto Final – Etapa III)

Landing page da loja fictícia **TecladoMania**, desenvolvida pela agência **TechHard** para a disciplina Desenvolvimento de Sistemas Web I – Faculdade QI.

**Grupo:** Anderson de Jesus Correa, Luiz Gustavo Deglinomeni, Juliana E. Neumann e Yago de Linhares França
**Professor:** Cléber Figueiredo Fidelles

**Página publicada:** https://universeplayshoponline-crypto.github.io/tecladomania/

## Tecnologias
HTML5 (layout semântico), CSS3 (Grid, Flexbox, media queries) e JavaScript (validação e interações).

## Estrutura
```
index.html      → estrutura da página (Telas 1 a 8 da prototipagem)
css/style.css   → visual, acessibilidade e responsividade
js/script.js    → menu do celular, seleção de produto, máscara/validação, confirmação/falha
img/            → fotos dos produtos (JPG, Unsplash), logo, mapa e ilustrações (SVG)
.gitignore      → arquivos locais ignorados pelo Git
```

## Requisitos atendidos
| Requisito | Onde está |
|---|---|
| RF01, RF15 | Cabeçalho, menu e banner com botões |
| RF02 | Seção "Por que um teclado mecânico?" |
| RF03 | Catálogo (K-01, K-02, Kit Gamer – preços demonstrativos) |
| RF04 | Comparação de switches Red, Blue e Brown (cartões + tabela) |
| RF05, RF06 | Formulário com nome, WhatsApp, bairro e aviso de privacidade |
| RF07 | Validação em JavaScript com mensagem em cada campo |
| RF08, RF09 | Confirmação com cupom BEMVINDO10 (só após envio aceito) e aviso de falha |
| RF10, RF11 | Endereço real, horário, mapa ilustrativo, link "Como chegar" (Google Maps), retirada/entrega |
| RF12 | Botão flutuante de WhatsApp e botão na confirmação, número (51) 99456-4464 |
| RF13, RF14 | Depoimentos (exemplos) e perguntas frequentes |
| RF16, RNF03 | Layout responsivo para computador, tablet e celular |
| RF17 | **Parcial – modo demonstração:** o envio é simulado e os contatos não são recebidos. O código já está pronto para o Formspree (`ENDERECO_ENVIO` em `js/script.js`), falta só criar a conta e colar o endereço |
| RNF08 | `alt` nas imagens, `label` nos campos, foco visível, link "pular para o conteúdo", navegação por teclado |

## Receber os contatos de verdade (opcional)
1. Crie uma conta grátis em https://formspree.io e um novo formulário.
2. Copie o endereço (ex.: `https://formspree.io/f/abcdwxyz`).
3. Cole em `ENDERECO_ENVIO` no início de `js/script.js` (caso utilize outro domínio além de `formspree.io`, atualize também a meta tag `Content-Security-Policy` em `index.html`).

**Situação atual:** a página está publicada em **modo demonstração**: simula o envio, exibe aviso informativo na confirmação e **não guarda nem encaminha** os dados preenchidos.
Para testar a falha de envio (T06), abra a página com `?falha=1` no final do endereço.

## Publicar no GitHub Pages
1. Suba os arquivos para um repositório no GitHub (o `index.html` na raiz).
2. Em **Settings → Pages**, escolha a branch `main` e a pasta `/ (root)`.
3. Depois de alguns minutos o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Testes realizados (plano da Etapa II)
| Teste | Resultado |
|---|---|
| T01 Navegação | Menu e botões levam à seção correta |
| T02 Catálogo | Cartões exibem imagem, nome, descrição e preço |
| T03 Formulário vazio | Mostra erro em todos os campos obrigatórios |
| T04 WhatsApp inválido | Pede a correção do número |
| T05 Envio válido | Mostra a confirmação com o cupom (envio simulado, modo demonstração) |
| T06 Falha de envio | Mostra aviso e orienta usar o WhatsApp |
| T07 WhatsApp | Abre conversa com o número (51) 99456-4464 |
| T08 Responsividade | Sem rolagem horizontal em 1366px, 800px e 390px |
| T09 Navegadores | Testado no Chrome e no motor do Edge (Chromium), inclusive na versão publicada; conferir no Firefox |
| T10 Imagens | Carregam com proporção correta |

> Endereço e WhatsApp são reais (Rua dos Jaborandis, 145 – Igara, Canoas/RS). Preços, cupom, horários e depoimentos são dados demonstrativos.

## Créditos das imagens
Fotos da [Unsplash](https://unsplash.com) (Licença Unsplash, uso gratuito). São ilustrativas: os modelos e preços da loja são demonstrativos.
- Banner: Bestami Sarıkaya (@bbestamis)
- Teclado K-01: Kien Lee (@kienlee)
- Teclado K-02: Martin Garrido (@martingarrido)
- Kit Gamer: ELLA DON (@elladon)
