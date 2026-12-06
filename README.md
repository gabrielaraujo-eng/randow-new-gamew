# Randow New Gamew

![Banner promocional do Randow New Gamew](assets/randow-new-game-banner.png)

> Jogo de RNG e abertura de baús criado por [Gabriel Lúcio de Araújo](https://github.com/gabrielaraujo-eng).

![Top Language](https://img.shields.io/github/languages/top/gabrielaraujo-eng/randow-new-gamew)
![Languages Count](https://img.shields.io/github/languages/count/gabrielaraujo-eng/randow-new-gamew)
![Code Size](https://img.shields.io/github/languages/code-size/gabrielaraujo-eng/randow-new-gamew)
![Repository Size](https://img.shields.io/github/repo-size/gabrielaraujo-eng/randow-new-gamew)
![Link Checker](https://github.com/gabrielaraujo-eng/randow-new-gamew/actions/workflows/link-checker.yml/badge.svg)
![Deploy Status](https://github.com/gabrielaraujo-eng/randow-new-gamew/actions/workflows/pages.yml/badge.svg)

**[▶ Jogar Randow New Gamew](https://gabrielaraujo-eng.github.io/randow-new-gamew/)** · **[Ver o código no GitHub](https://github.com/gabrielaraujo-eng/randow-new-gamew)**

Randow New Gamew é um jogo de navegador sobre sorte, coleção e progressão de longo prazo. Abra baús dimensionais, descubra relíquias cada vez mais raras, venda duplicatas, compre upgrades e faça Ascensões para voltar mais forte.

O banner usa os próprios elementos visuais do jogo — o baú em SVG, a fenda dimensional, as cores das raridades e os emblemas geométricos — em vez de uma arte genérica externa.

## O que jogar

- **Abertura de baús:** escolha o baú, pague o custo e acompanhe uma abertura com tremor, partículas, luz e fanfarra.
- **10 raridades:** Comum, Incomum, Raro, Épico, Lendário, Mítico, Divino, Secreto, Celestial e Transcendente.
- **8 baús:** Madeira, Bronze, Prata, Ouro, Cristal, Mítico, Vazio e Celestial.
- **Mochila:** catalogue 40 relíquias, veja o que falta, trave itens importantes e venda duplicatas.
- **Upgrades:** melhore Sorte, Velocidade de Abertura, Multiplicador de Moedas, Valor dos Itens, Descoberta de Baús, Abertura Múltipla e Eco da Fenda.
- **Metas e conquistas:** complete objetivos, resgate moedas e XP e registre descobertas especiais.
- **Ascensão:** reinicie a rodada para ganhar Essência, mantendo a coleção, o nível, os recordes e a progressão permanente.
- **Sons e partículas:** efeitos sonoros são sintetizados pela Web Audio API e as partículas são desenhadas no canvas.

## Como jogar

Comece pelo **Baú de Madeira**. Abra baús, venda itens repetidos e use as moedas para desbloquear os próximos baús e comprar upgrades. A chance exibida considera sua Sorte, mas as raridades altas continuam extremamente difíceis.

Quando a rodada atingir o requisito de **Ascensão**, você poderá reiniciar moedas, upgrades e baús desbloqueados em troca de Essência. O progresso é salvo automaticamente neste navegador.

## Versão atual

A versão publicada neste repositório é a **Randow New Gamew v1.3**. Ela corresponde ao arquivo de origem `RandowNewGamew1.4.zip` guardado no Drive e foi renomeada como v1.3 conforme a organização das versões do projeto.

## Stack

- HTML5, CSS3 e JavaScript puro com módulos ES.
- SVG inline para baús e emblemas de relíquias.
- Canvas 2D para partículas e efeitos de abertura.
- Web Audio API para efeitos sonoros sintetizados no navegador.
- `localStorage` para progresso, inventário, configurações, recordes e conquistas.
- Sem backend, contas ou envio do progresso para um servidor.
- SEO com Open Graph, Twitter Card, JSON-LD `VideoGame`, `robots.txt` e `sitemap.xml`.

## Estrutura

```text
index.html                         jogo e metadados SEO
js/data.js                         raridades, itens, baús e SVGs do jogo
js/engine.js                       economia, sorte, drops, upgrades e Ascensão
js/main.js                         telas, navegação, animações, áudio e partículas
style.css                          interface responsiva e efeitos visuais
assets/randow-new-game-banner.png  banner promocional do projeto
assets/favicon.svg                 ícone do navegador
.github/workflows/pages.yml        publicação no GitHub Pages
versoes-antigas/RandowNewGamew-v1.0.zip  versão arquivada v1.0
versoes-antigas/RandowNewGamew-v1.1.zip  versão arquivada v1.1
versoes-antigas/RandowNewGamew-v1.2.zip  versão arquivada v1.2
```

## Privacidade

O jogo funciona localmente no navegador. Moedas, inventário, configurações, recordes e conquistas ficam no `localStorage` do dispositivo. Não há login, servidor próprio ou coleta independente de dados.

## Créditos

Criado por **Gabriel Lúcio de Araújo**.
