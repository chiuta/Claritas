# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · **Português** · [Deutsch](README.de.md) · [Magyar](README.hu.md)

**Versão: 1.11.1 · Última atualização: 2026-12-26**

Extensão de acessibilidade tudo em um, gratuita. Sem telemetria, sem contas, sem pedidos de rede automáticos: tudo fica no seu navegador. A extensão só envia um pedido próprio quando carrega em «Procurar nova versão».

Não é uma ferramenta de conformidade: melhora a leitura para o utilizador e não torna um site conforme com as WCAG.

## O que faz
- **Modo simples** (popup): apenas contraste e tamanho, para quem se perde com tantas opções; a escolha é guardada.
- **Correção automática do contraste (WCAG AA/AAA)**: mede o contraste real texto/fundo e ajusta apenas o texto insuficiente, incluindo campos desativados. Desde a 1.8.1 também trata texto sobre imagens de fundo (cor média das imagens da mesma origem ou data:, caso contrário escolha prudente branco/preto com um halo); ícones pequenos não são tratados como fundos. Popup (1.9): pesquisa em todas as definições (`/` ou Ctrl+K), ações rápidas (tema seguinte, leitura em voz alta, tamanho do texto), barra de separadores fixa com navegação por setas, último separador memorizado.
- **Temas de alto contraste**, filtros de cor, **daltonismo** (correção e simulação), filtro de luz azul, simulador de visão.
- **Texto**: zoom, tamanho, espaçamento, tipos de letra (adequado à dislexia, Lexend, Atkinson Hyperlegible), alinhamento à esquerda.
- **Leitura**: régua, máscara, lupa, modo de leitura, leitura rápida, leitura em voz alta (vozes locais), realces com exportação.
- **Motricidade e controlo**: alvos de clique grandes, clique por permanência, varrimento com um só botão, etiquetas numeradas, desbloqueio de colar.
- **Calma e estabilidade**: oculta avisos e janelas pop-up, reflow, congela GIF, mantém o foco visível.
- **Auditoria WCAG 2.2** com monitorização contínua e verificações manuais.
- **Captura de ecrã local** (área visível, região, página inteira, elemento) com anotações, cobertura automática de dados pessoais (também em frames e shadow DOM) e ZIP com PNG + descrição (.md).
- **Gravação de ecrã local** com anéis ao clicar, teclas mostradas e registo de ações WebVTT.
- **Perfis**, definições por site, exportação/importação JSON, políticas empresariais (managed storage).
- **Procurar nova versão** (botão no fundo da janela da extensão): pede a `api.github.com` a lista de versões do Claritas e diz se existe uma mais recente. Não descarrega nem instala nada.
- **8 idiomas**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Novidades da 1.11

Tudo vem desativado por predefinição (popup → Mais → «Novas ferramentas (v1.11)»; o passaporte está no separador Perfis). Tudo corre localmente.

- **Continuar noutro dispositivo**: um código QR com o endereço da página e a posição de leitura (ligação com fragmento de texto). Sem servidor.
- **Correções como CSS**: exporta as correções de cor aplicadas pelo Claritas como folha de estilo para o programador do site.
- **Aviso ao proprietário do site**: uma mensagem pronta a editar, com os problemas encontrados, exemplos, a declaração de acessibilidade do site e o endereço de contacto. A extensão não envia nada.
- **Faixa de leitura**: o texto sob o ponteiro ou em foco, em grande numa barra fixa.
- **Semáforo da página**: uma nota de esforço de 0 a 100 no ícone; opcionalmente, modo calmo automático nas páginas a vermelho.
- **Ajudas conforme o tipo de página**: formulários, artigos, tabelas e páginas de vídeo recebem ajudas diferentes.
- **Sugestões a partir de gestos**: após ampliar ou reler repetidamente, uma só sugestão de cada tipo; podem ser desligadas de vez.
- **Paisagem sonora**: sinais curtos para títulos, campos e zonas ao deslocar, e um resumo falado da página.
- **Contraste a partir dos píxeis apresentados**: para texto sobre imagens ou vídeo, medido numa captura local da área visível.
- **Passaporte de definições**: um código curto que se pode digitar, ou um código QR, leva as suas definições para outro computador; o modo convidado repõe as definições anteriores ao reiniciar o navegador.

Fórmula da nota: tempo de leitura (2,5 pontos por minuto, no máximo 25) + movimento (5 por cada animação sem fim, 8 por cada reprodução automática, no máximo 25) + elementos fixos que cobrem pelo menos 15 % da janela (10 cada, no máximo 20) + proporção de textos com contraste insuficiente × 80 (no máximo 20) + molduras incorporadas (2 cada, no máximo 10). Verde abaixo de 35, amarelo de 35 a 64, vermelho a partir de 65. É uma estimativa, não uma medida de conformidade.

Limites: as ligações com fragmento de texto dependem do navegador; a verificação por píxeis cobre apenas a área visível e o texto pode piscar por um instante; o modo convidado repõe as definições, mas não apaga os destaques ou notas feitos entretanto; nenhuma das novas ferramentas foi testada com utilizadores nem com leitores de ecrã.

## Instalação

Escolha o pacote adequado ao seu navegador (pasta `dist/` ou ficheiros da versão):

| Pacote | Navegadores |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale e qualquer navegador Chromium 88+ |
| `claritas-firefox.zip` | Firefox (computador 115+ e Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (requer um Mac com Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Navegadores antigos (experimental, Manifest V2; não verificado em navegadores antigos reais) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (requer um Mac com Xcode) — Navegadores antigos (experimental, Manifest V2; não verificado em navegadores antigos reais) |

As versões mínimas declaradas (88 / 115 / 120) **não foram testadas**; verificado apenas nas versões atuais.

- **Família Chromium**: descompacte, abra a página de extensões (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), ative o *modo de programador*, escolha *Carregar sem compactação* e selecione a pasta.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Carregar extensão temporária* → `manifest.json`. Para instalação permanente, assine-o como extensão não listada em addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: num Mac com Xcode execute `./build-safari.sh` a partir do código descompactado e ative-o em Safari → Definições → Extensões.
- **Telemóvel**: Firefox Android (através de uma coleção personalizada de extensões), Edge Android e Samsung Internet (através das respetivas lojas). Chrome, Brave e Opera no Android não aceitam extensões.

## Atalhos

`Alt+Shift+O` ativar/desativar · `D` tema · `L` leitura · `G` régua · `Alt+Shift+P` menu de captura · `Alt+Shift+H` etiquetas numeradas · `Alt+Shift+S` varrimento. Alteram-se nas definições de atalhos das extensões do navegador (o popup tem um botão para isso).

## Privacidade

Sem pedidos de rede automáticos, sem telemetria, sem contas. As capturas e gravações são criadas e guardadas localmente no seu navegador. O botão «Procurar nova versão», no fundo da janela da extensão, contacta `api.github.com` apenas quando carrega nele; o GitHub vê então o seu endereço IP.

## Limites conhecidos

- Safari e Samsung Internet não têm políticas empresariais (managed); o Firefox Android não tem gravação de ecrã.
- O Safari iOS pode cortar as capturas; use a captura de região ou de elemento.
- Testado automaticamente em CI nos navegadores atuais da família Chromium e no Firefox; para o Safari e os restantes navegadores, veja no fluxo de CI o que é e não é executado. Não testado com leitores de ecrã.
- A procura de versões está testada em Node e no Chromium com respostas simuladas do GitHub; não testada no Firefox nem no Safari.

## Resultados medidos

Medido em páginas reais (CI, Chrome for Testing, 20 páginas públicas que carregam da mesma forma sem a extensão): a regra de contraste independente do axe-core reportou 292 elementos com falha sem o Claritas e 0 com ele (11 das 20 páginas não tinham nenhum à partida). Uma execução anterior, com um conjunto de páginas ligeiramente diferente (as páginas mudam entre execuções), deixou 11 falhas e uma página pior em um único elemento, por isso «zero» não é garantido. Não medido: texto sobre imagens ou gradientes, estados de hover e foco, conteúdo carregado mais tarde, páginas atrás de login. Não é prova de conformidade.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licença

Apache-2.0 — copyright Alexandru-Ionuț Chiuță (Alexio).

## Apoio

Se o Claritas lhe for útil, pode apoiar o trabalho: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Política de privacidade: [PRIVACY.md](PRIVACY.pt.md)

Site: https://claritas.chiuta.ro

Install: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Estado de verificação (v1.6.0): testado automaticamente em CI no Chromium, Edge, Brave, Firefox (vários canais), Safari 27.2 real no macOS, Safari 26.2 no simulador iPhone/iPad, Chrome 113 e Firefox 162 no Android 14 (emulador). Verificado em CI no Linux para v1.7.0: Opera 140 (todos os 12 ficheiros de teste). Não verificado: Vivaldi (arranca, mas a ligação de depuração automática expira), Samsung Internet real, a extensão ativada no Safari/iOS reais, Chrome de marca. Alt+Shift+O/D/L/G podem ser alterados no navegador; P/H/S/M são fixos. O botão de definição só abre dexonline.ro ou Wiktionary ao clicar.

## Módulos opcionais (v1.8)
Todos estão desligados por predefinição (popup → «Mais» → «Módulos opcionais (v1.8)»). Tudo corre localmente; nada é enviado para lado nenhum.
- **Inspetor de contraste** (Alt+Shift+I): passe o rato ou foque um texto para ver as cores reais, o rácio, AA/AAA e uma correção sugerida; clique para fixar.
- **Mapa da ordem de tabulação** (Alt+Shift+T): emblemas numerados na ordem de tabulação, nome acessível e função de cada controlo, com os problemas (sem nome, tabindex positivo, aria-hidden num elemento focável, saltos para trás).
- **Lista de leitura e notas** (Alt+Shift+B): guarda páginas, texto selecionado e notas no navegador; exporta em Markdown/JSON, importa JSON.
- **CSS próprio por site** (Alt+Shift+U): guardado localmente; `@import` e URL externos removidos; modelos (barras não fixas, ligações sublinhadas, espaçamento, ocultar faixas).
- **Fórmulas** (Alt+Shift+Q): descrições faladas de MathML (frações, potências, raízes, somas, letras gregas; romeno e inglês) e leitura em voz alta.
- **Guia de vozes** (popup → Voz): classifica as vozes para a sua língua, locais antes das online, com botão de teste.
- **IA local** (Alt+Shift+A, classe B): perguntas sobre a página e descrições de imagens sugeridas através da Prompt API do Chrome (Chrome 148+ com modelo local). Só com o seu consentimento; marcadas «geradas automaticamente». Não testado com um modelo real.
- **Pacotes opcionais**: `-axe` acrescenta a auditoria axe-core (MPL-2.0) e `-pdf` um leitor PDF local (pdf.js, Apache-2.0: índice, pesquisa, temas, leitura, guardar .txt). Constroem-se com `tools/fetch_vendor.sh` e depois `python build.py`.
- **Verificado (Chromium, extensão real)**: `test/t15_v18.py`. As verificações do Firefox estão em `test/ff_selenium.py`. Confirmado em CI (12/11/2026): Edge e Opera (Linux) com o mesmo ficheiro, e as verificações do Firefox de `test/ff_selenium.py` em Linux e Windows (estável, ESR, beta, nightly, developer edition); o Firefox no macOS não correu (limite do GitHub). Sem cobertura: Safari, um modelo local real, a transferência dos ficheiros .md/.json.

## Módulos opcionais (v1.7)
Todos estão desativados por predefinição (popup → «Mais» → «Módulos opcionais (v1.7)»). Não há telemetria; o botão «O que sai do navegador?» lê o código da extensão e lista os endereços e chamadas de rede encontrados.
- **Navegação rápida**: Alt+Shift+J/K título seguinte/anterior, M/N região seguinte/anterior, L lista filtrável de regiões, títulos e ligações, G destaque do parágrafo; foco ampliado e visível.
- **Controlo por voz** (Alt+Shift+V): comandos como «next heading», «zoom in», «read», «help». No Chrome o áudio é processado pelo serviço de voz do navegador; o Firefox não o tem.
- **Resumo, texto simplificado, glossário** (Alt+Shift+Y): resumo por seleção estatística de frases (não IA; usa o modelo local do Chrome apenas se «IA local» estiver ativa e disponível), simplificação que só divide frases longas, glossário de abreviaturas definidas na página e palavras longas (com o dicionário local, se importado).
- **Descrições para imagens sem alt**: a partir de legenda, título, texto da ligação ou nome do ficheiro; marcadas «gerado automaticamente». A imagem não é analisada.
- **Legendas em direto** (Alt+Shift+C): apenas a fala captada pelo microfone, não o áudio de vídeos ou da página.
- **Perfis novos**: idosos, tremor/motricidade, fotossensibilidade, TDAH/concentração.
- **Regras por site**: exportar/importar JSON ou lista de domínios a desativar.
- **Relatório de auditoria**: HTML, CSV ou JSON com correspondência WCAG 2.2 / EN 301 549, correções sugeridas e comparação com uma referência guardada.
- **Modo CI**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (código de saída 1 acima do limiar). Cobre apenas as regras automáticas do Claritas.
- **Verificado (Chromium, extensão real)**: 36 verificações em `test/t14_v17.py`. **Não verificado**: reconhecimento de voz com voz real (apenas início/paragem e o analisador de comandos), legendas em direto com voz real, os módulos no Firefox/Safari.

[Security](SECURITY.md) · [Governance](GOVERNANCE.md) · [Contributing](CONTRIBUTING.md) · [Contrast benchmark](tools/contrast_benchmark.py)

## Módulos opcionais (v1.6)
Todos desligados por defeito (popup → «Módulos opcionais»); nada sai do navegador. Classes gramaticais no Leitor (romeno/inglês, heurístico), regras de auditoria adicionais (ARIA, formulários, main, zoom, legendas), dicionário local (o seu JSON/TSV, máx. 4 MB), sincronização das definições com `storage.sync` do navegador (sem dicionário nem gravações) e OCR local no pacote separado `claritas-*-ocr.zip` (~20 MB; verificado automaticamente apenas no Chromium, Firefox/Safari não verificados).
