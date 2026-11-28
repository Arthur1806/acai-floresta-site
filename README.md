# Açaí Floresta — site institucional

Site one-page da **Açaí Floresta** (303 Norte, Brasília), feito com [Astro](https://astro.build): HTML estático, CSS próprio e um único script leve (menu, revelação na rolagem e parallax do hero). Não há imagens externas: as ilustrações dos potes são vetores sem marca.

## Comandos

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:4321
npm run build     # gera /dist (estático, pronto para qualquer hospedagem)
npm run preview   # serve /dist localmente
npm run check     # verificação de tipos/diagnósticos do Astro
npm run og        # regenera public/og.png (imagem de compartilhamento)
```

Para gerar URL canônica e Open Graph absolutos, defina o domínio no build:

```bash
SITE_URL=https://seu-dominio.com.br npm run build
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Endereço, telefone, links, horário, textos da marca | `src/data/site.ts` |
| Logo: símbolo vetorizado + nome | `src/components/LogoMark.astro` + `src/components/Wordmark.astro` |
| Favicon (símbolo da marca) | `public/favicon.svg` |
| Fotos oficiais (otimizadas no build em AVIF/WebP) | `src/assets/fotos/`, usadas em `About.astro`, `Product.astro` e `Instagram.astro` (`<PhotoSlot image={…} alt="…" />`) |
| Sabores em destaque (nome, descrição, foto, cor) | `src/data/menu.ts` + fotos em `src/assets/cardapio/` |
| Vídeo de abertura do hero (toca uma vez e congela no último quadro) | `public/videos/acai-copo-explosao.mp4` e `-mobile.mp4` (cor em cima, transparência embaixo); 1º e último quadro em `src/assets/fotos/hero-copo-inicio.webp` e `hero-copo-final.webp`; lógica em `src/scripts/hero-video.ts` |
| Cores e tipografia | `src/styles/global.css` (`:root`) |

## Informações verificadas (10/11/2026)

Fontes: Instagram oficial [@acaiflorestabsb](https://www.instagram.com/acaiflorestabsb), Linktree oficial (link da bio) e perfil da empresa no Google.

- "Desde 2011", "Açaí com autenticidade", "Origem e qualidade comprovadas" (bio do Instagram)
- "Alta concentração de fruto e controle rigoroso de qualidade… cremoso, nutritivo e verdadeiro…" (Linktree)
- Pet friendly (post oficial de 10/01/2023)
- Endereço: CLN 303, Bloco E, Asa Norte, Brasília/DF, CEP 70735-550
- WhatsApp/telefone: (61) 3024-8047
- Links de pedido (iFood) e de avaliação no Google (Linktree)

## Pendências para concluir a personalização

1. **Logo:** o símbolo (folhas + frutos) foi vetorizado a partir da imagem enviada e já está no menu e no favicon. Se houver o arquivo vetorial original (SVG/AI/PDF), vale substituir em `LogoMark.astro` para fidelidade total.
2. **Número da loja:** o post oficial de 2023 mostra "Lj 40" e o Google mostra "Lj 32". Confirme e preencha `address.unit`.
3. **Horário de funcionamento oficial:** preencha `hours` (o site hoje direciona ao Google Maps/WhatsApp).
4. **Fotos:** já aplicadas: copo com frutas recortado (hero, com movimento), fachada (A Floresta), mão com copo (Nosso açaí), copos em brinde e post de 25/09/2017 (Instagram). A foto dos três copos tem só 382 px de largura; uma versão em resolução maior deixaria o card mais nítido em telas retina.
5. **Cardápio online:** o link "Cardápio" do Linktree (cardapioweb) estava "SITE DESATIVADO". O site usa o iFood para o cardápio.
6. **Domínio** do site (`SITE_URL`) e, se houver, **e-mail** de contato.
7. Opcional: preços e tamanhos oficiais, caso queiram exibi-los na seção "Sabores" (hoje o site direciona ao iFood).

## Observação sobre CPUs sem AVX2

Algumas versões nativas do toolchain (Rolldown e compilador do Astro) exigem AVX2. Em máquinas sem essa instrução, `npm run build` termina com `Illegal instruction`. Contorno local (não versionado):

```bash
npm install --no-save --force @rolldown/binding-wasm32-wasi @astrojs/compiler-binding-wasm32-wasi
# remova (ou mova) node_modules/@rolldown/binding-linux-x64-gnu e node_modules/@astrojs/compiler-binding-linux-x64-gnu
```

Use as versões das bindings iguais às de `rolldown` e `@astrojs/compiler-binding` instaladas.
