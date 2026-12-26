# Claritas — Política de privacidade

**Versão 1.11.1 · Última atualização: 26 dez 2026** · [English](PRIVACY.md) · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · Português · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Tradução assistida por máquina, ainda não revista por um falante nativo. Em caso de diferença, prevalece o texto em inglês (PRIVACY.md).

O Claritas é uma extensão de acessibilidade gratuita e de código aberto (Apache-2.0). **Não tem telemetria, análises, contas nem servidores próprios.** Este documento indica exatamente o que armazena e os poucos casos em que um terceiro recebe dados: funções do navegador e a procura de versões que inicia por si.

## O que o Claritas armazena
Tudo é guardado no armazenamento de extensões do navegador (`storage.local`):
- as suas definições, perfis e regras por site;
- as funcionalidades opcionais que ativar: lista de leitura e notas, o seu CSS por site, um ficheiro de dicionário que importar, realces.

As capturas de ecrã e as gravações de ecrã são criadas no navegador e guardadas diretamente na pasta Transferências. O Claritas nunca as envia.

Pode exportar ou apagar tudo a partir da janela do popup ou removendo a extensão.

## O que o Claritas lê
Para fazer o seu trabalho (corrigir o contraste, ler em voz alta, auditar, etc.), o script de conteúdo lê as páginas que visita **dentro do seu navegador**. O Claritas não envia o conteúdo das páginas para lado nenhum. O botão «O que sai do navegador?» do painel de módulos opcionais lê o código da própria extensão e lista cada chamada de rede encontrada, para que o possa verificar.

Para estimar o contraste do texto sobre uma imagem de fundo, o script de conteúdo pode descodificar essa imagem localmente (uma pequena tela) quando é uma imagem `data:`/`blob:` ou provém do mesmo site da página (normalmente já na cache). O Claritas nunca obtém imagens de outros sites e nada sobre a imagem é guardado ou enviado.

## Casos em que os dados podem sair do navegador
Nunca ativos por predefinição, ou apenas por ação explícita sua:
1. **Botão de definição**: abre o dexonline.ro ou o Wiktionary num novo separador, só quando o prime. Esses sites veem a palavra pesquisada.
2. **Controlo por voz e legendas em direto (Chrome)**: o serviço de reconhecimento de voz do navegador processa o áudio, segundo os termos da Google. O Firefox não tem esse serviço.
3. **Sincronização de definições (desativada por predefinição)**: usa o `storage.sync` do navegador, sincronizado pelo fabricante. Inclui apenas definições e regras por site, nunca dicionário, notas, capturas ou gravações.
4. **IA no dispositivo (desativada por predefinição)**: usa a Prompt API do Chrome com o modelo já presente no computador. O Claritas não envia texto das páginas para nenhum servidor; o Chrome pode transferir o seu próprio modelo, o que é comportamento do Chrome.
5. **Pacotes opcionais** (`-ocr`, `-axe`, `-pdf`): incluídos e executados localmente; não fazem pedidos.
6. **Ferramentas adicionadas na 1.11**: o botão «Aviso ao proprietário do site» abre o seu próprio programa de e-mail com um rascunho, apenas quando o prime; o Claritas não envia nada. Os códigos QR são desenhados localmente e contêm apenas o endereço da página ou as suas definições. A verificação de contraste por píxeis captura a área visível no navegador e descarta a imagem após a medição.
7. **Procurar nova versão** (botão no fundo da janela da extensão): apenas quando carrega nele, o Claritas pede a `api.github.com` a lista pública das suas versões. O GitHub vê o seu endereço IP, como qualquer site que visita. Não são enviados cookies, definições nem conteúdo de páginas, nada é descarregado nem instalado e a resposta não é guardada.

## Permissões
- `storage`: guardar as suas definições.
- Acesso a todos os sites (script de conteúdo em `<all_urls>`, todas as frames): necessário para aplicar correções de contraste, temas e ferramentas em qualquer página onde as queira usar. A extensão pode ser desativada globalmente ou por site.

## Crianças
O Claritas não recolhe dados pessoais de ninguém, incluindo crianças.

## Alterações
As alterações a esta política aparecem neste ficheiro e no histórico do repositório: https://github.com/chiuta/Claritas

## Contacto
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
