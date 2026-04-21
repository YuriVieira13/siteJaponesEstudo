# Kaze 風 — Izakaya Contemporanea

## Visao Geral
Landing page completa para izakaya japonesa contemporanea com visual dark, elementos de caligrafia japonesa, animacoes 3D e motion design avancado.

## Estrutura de Arquivos
```
kaze/
  index.html              — Landing page principal
  css/style.css           — Estilos globais
  js/main.js              — JavaScript (loader, scroll, reveals, temas, parallax)
  sushi-bar/index.html    — Cardapio do sushi bar
  ramen/index.html        — Variedades de ramen
  sake-menu/index.html    — Colecao de sakes
  omakase/index.html      — Experiencia omakase + reservas
  SITE-DETAILS.md         — Este arquivo
```

## Paleta de Cores (Tema Padrao - Torii)
| Variavel       | Cor       | Uso                    |
|----------------|-----------|------------------------|
| --bg           | #0a0a0a   | Fundo principal        |
| --bg-elevated  | #121212   | Fundo elevado          |
| --bg-card      | #161616   | Cards                  |
| --accent       | #c41e2a   | Vermelho torii (destaque) |
| --gold         | #d4a843   | Dourado (secundario)   |
| --text         | #f5f0e8   | Texto principal        |
| --text-muted   | #a09888   | Texto secundario       |
| --text-dim     | #5a5248   | Texto terciario        |

## Temas Disponiveis
1. **Torii** (default) — Preto + Vermelho + Dourado
2. **Zen** — Verde escuro + Verde sage
3. **Sakura** — Rosa escuro + Rosa claro
4. **Indigo** — Azul escuro + Azul indigo
5. **Washi** — Modo claro (papel japones + vermelho escuro)
6. **Custom** — Color pickers personalizados

## Fontes
- **Display**: Noto Serif JP (serifada japonesa, titulos + kanjis)
- **Body**: Zen Kaku Gothic New (sans, textos)
- **UI**: DM Sans (sans-serif, labels/botoes)

## Secoes da Landing Page
1. Hero com kanji gigante, texto vertical, grain overlay
2. Divider japones (道)
3. Filosofia (principios com kanjis: 鮮 技 心)
4. Especialidades (4 cards 3D com flip - preserve-3d)
5. Menu Destaque (entradas + principais com stagger)
6. Sake (parallax section)
7. Galeria (mosaico com clip-path horizontal reveals)
8. Experiencia Omakase
9. Depoimentos
10. Localizacao
11. CTA Reservas
12. Footer com SVGs de redes sociais

## Elementos Japoneses Unicos
- Kanji decorativo no hero (風) em tamanho gigante
- Texto vertical (writing-mode: vertical-rl) nas laterais do hero
- Kanjis nos principios da filosofia (鮮 技 心)
- Kanjis nos cards de especialidades (寿司 拉麺 酒 お任せ)
- Divider com kanji (道)
- Kanjis nos cards de ramen (豚骨 味噌 辛 醤油 黒)
- Kanji decorativo no CTA

## Animacoes e Motion Design
- **Reveal Up**: opacity + translateY + blur (Jakub Krehel materializing)
- **Clip Reveal Horizontal**: clip-path inset from right (wipe japones)
- **Stagger**: delay progressivo por --i
- **3D Card Flip**: rotateY(180deg) com preserve-3d
- **Parallax**: hero e sake section
- **Loader**: kanji breathing + progress bar
- **Dot Pulse**: scroll indicator animado
- **Scale on Press**: buttons com scale(0.97)
- **Custom Easing**: ease-out-expo, ease-out-quart

## Subpaginas
- **Sushi Bar**: Grid de pecas com precos, descricoes e quantidade
- **Ramen**: Cards com kanjis, niveis de picancia visual, tags
- **Sake Menu**: Cards com regiao, tipo, harmonizacao, volume
- **Omakase**: Jornada de 5 etapas + formulario de reserva

## Funcionalidades
- Loader com animacao de kanji
- Header blur on scroll
- Menu mobile slide-in
- IntersectionObserver para reveals
- Parallax em hero e sake
- Painel de temas (5 presets + custom)
- localStorage para tema
- Botao WhatsApp flutuante
- Smooth scroll
- prefers-reduced-motion

## Imagens
Todas picsum.photos. IDs: 835, 292, 429, 312, 225, 452, 395, 326, 431, 488, 1057, 1080, 674, 366, 1060
