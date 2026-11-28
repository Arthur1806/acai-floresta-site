# Cardápio digital — Açaí Floresta

Página de **vitrine** do cardápio (sem pedidos): produtos, fotos, descrições e preços do PDF `cardapio_acai-floresta.pdf`.
É independente do site institucional: fica nesta pasta, fora do build do Astro, com caminhos relativos e pronta para ser publicada sozinha num subdomínio (ex.: `cardapio.seudominio.com.br`).

- `index.html`: HTML + CSS + JavaScript puros, sem build. Dependências externas: Google Fonts e a biblioteca de rolagem suave [Lenis](https://github.com/darkroomengineering/lenis) 1.1.13 (via unpkg).
- `img/`: imagens em WebP.
- `favicon.svg`

## Rodar localmente

```bash
python3 -m http.server 4331 --directory cardapio
```

Abra `http://localhost:4331/`. Se a página aparecer desatualizada, recarregue com Ctrl+Shift+R.

## A abertura (cena do copo)

A primeira tela fica fixa enquanto a pessoa rola, e a rolagem controla a animação (`render(p)`, com `p` de 0 a 1):

1. Hero com o copo da Açaí Floresta coberto de leite condensado, paçoca e leite Ninho.
2. O copo balança, tomba e quica no chão. A câmera se afasta e a tela treme no impacto.
3. Os farelos de paçoca e o Ninho voam com gravidade, quicam e param no chão, levantando uma nuvem de leite em pó.
4. O leite condensado escorre da boca do copo e forma uma poça brilhante. O açaí escorre por baixo, e o leite condensado do topo também desce para a poça.
5. Uma onda de creme sobe e cobre a tela, virando o fundo do cardápio.

Como é feito:

- **Líquido**: shader WebGL (campo de *metaballs* com relevo, brilho especular, reflexo nas bordas e sombra de contato). Sem WebGL, cai para um desenho 2D simples.
- **Farelos e Ninho**: sprites gerados por procedimento (relevo + textura), desenhados num canvas 2D com física de queda e quique.
- **Rolagem**: Lenis suaviza a roda do mouse/trackpad. No celular a rolagem é a nativa. A animação lê a posição da rolagem a cada quadro, então também volta ao rolar para cima.
- Com "reduzir movimento" ligado no aparelho, a página mostra só o hero, sem animação e sem rolagem suave.

## Imagens

| Arquivo | Origem |
| --- | --- |
| `copo-floresta.webp` | `src/assets/fotos/mao-copo-acai-logo.webp`, com a mão removida (as partes do copo cobertas pelos dedos foram reconstruídas) e o copo endireitado |
| `copo-tradicional.webp`, `copo-ninho.webp`, `copo-morango.webp`, `copo-maracuja.webp`, `copo-cupuacu.webp` | Fotos `src/assets/cardapio/*.avif`, com o fundo branco removido |
| `fx-pacoca.webp`, `fx-ninho.webp`, `fx-nuvem.webp` | Gerados por procedimento para a animação |
| `fachada.webp` | `src/assets/fotos/fachada-303-norte.webp` |

As fotos dos casadinhos têm só 600×450 px. Versões maiores deixariam as miniaturas mais nítidas em telas retina.
Não há foto de Vitamina, Termogênico e Casquinha, por isso esses itens aparecem com ícones ilustrados.

## Cardápio

Todos os itens seguem o mesmo padrão: foto, nome, descrição curta e uma tabela com todos os tamanhos e preços.
As abas no topo ficam fixas e marcam a seção atual. O Açaí Puro tem o quadro "Monte o seu" em 3 passos (bater com, adoçar com, acompanhamentos grátis).

## Dados (do PDF)

Onde o PDF diverge do briefing, vale o PDF:

- **Mel** está em "Adoçar com" (R$ 5).
- Acompanhamentos grátis incluem **Leite Condensado** e **Mel** (9 opções). No PDF eles aparecem junto do Açaí Puro, e é lá que estão na página.
- **Vitaminas**: 300ml R$ 22, 500ml R$ 28, 700ml R$ 32.

## Quando for para o subdomínio

Publique a pasta `cardapio/` como um site estático à parte (Netlify, Vercel, Cloudflare Pages etc.) e aponte o DNS `cardapio.` para ele. Não há build.
