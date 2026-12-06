# Randow New Gamew

![Banner promocional do Randow New Gamew](assets/randow-new-game-banner.png)

> Jogo de RNG e abertura de baús criado por [Gabriel Lúcio de Araújo](https://github.com/gabrielaraujo-eng).
![Top Language](https://img.shields.io/github/languages/top/gabrielaraujo-eng/randow-new-gamew)
![Languages Count](https://img.shields.io/github/languages/count/gabrielaraujo-eng/randow-new-gamew)
![Code Size](https://img.shields.io/github/languages/code-size/gabrielaraujo-eng/randow-new-gamew)
![Repository Size](https://img.shields.io/github/repo-size/gabrielaraujo-eng/randow-new-gamew)

**[▶ Jogar Randow New Gamew](https://gabrielaraujo-eng.github.io/randow-new-gamew/)** · **[Ver o código no GitHub](https://github.com/gabrielaraujo-eng/randow-new-gamew)**

Randow New Gamew é um jogo de navegador sobre sorte, coleção e progressão de longo prazo. Abra baús dimensionais, descubra relíquias cada vez mais raras, venda duplicatas, compre upgrades e faça Ascensões para voltar mais forte.

O banner usa os próprios elementos visuais do jogo — o baú em SVG, a fenda dimensional, as cores das raridades e os emblemas geométricos — em vez de uma arte genérica externa.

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
