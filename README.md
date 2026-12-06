# Bio Oliva · Layout da loja

Protótipo estático do site da Bio Oliva (cosméticos artesanais à base de oliva).
HTML, CSS e JavaScript puros: não precisa instalar nada nem rodar build.

## Estrutura

```
bio-oliva-site/
├── index.html              Páginas: Home, Categoria, Produto e Banners (troca pela barra "Ver página")
├── vercel.json             Configuração do Vercel (cache dos assets)
├── assets/
│   ├── css/style.css       Estilos, paleta e versão para celular
│   ├── js/main.js          Interações e ilustrações provisórias dos produtos
│   └── img/                Logo, favicon e marca em SVG
```

## Ver no computador

Dê dois cliques em `index.html`. Para acessar uma página direto, use `index.html#produto`,
`#categoria` ou `#banners`.

## Publicar no Vercel via GitHub

1. No GitHub, crie um repositório novo (ex.: `bio-oliva-site`).
2. Envie o conteúdo desta pasta (o `index.html` precisa ficar na raiz do repositório):
   - pelo site: **Add file > Upload files** e arraste todos os arquivos e a pasta `assets`; ou
   - pelo terminal:
     ```
     cd bio-oliva-site
     git init
     git add .
     git commit -m "Layout Bio Oliva"
     git branch -M main
     git remote add origin https://github.com/SEU-USUARIO/bio-oliva-site.git
     git push -u origin main
     ```
3. Em vercel.com, clique em **Add New > Project**, importe o repositório.
4. Em **Framework Preset** escolha **Other**. Deixe Build Command e Output Directory vazios.
5. Clique em **Deploy**. Cada novo commit no GitHub publica uma nova versão automaticamente.

## Paleta

| Papel | Hex |
| --- | --- |
| Oliva profundo (marca) | #4F5D2F |
| Oliva folha (destaques) | #6B7B3A |
| Sálvia (fundos alternados) | #DDE3CC |
| Linho (fundo geral) | #F8F4EC |
| Casca (texto) | #2F2A22 |
| Terracota (botão de compra) | #B5643C |
| Mel (selos) | #C8963E |
| Creme-mel (página de produto) | #F3E7D3 |

Fontes: Fraunces (títulos) e Nunito Sans (textos), via Google Fonts.

## Observações

- As imagens de produto e banners são ilustrações SVG provisórias geradas em `assets/js/main.js`.
  Para usar fotos reais, coloque os arquivos em `assets/img/` e troque as chamadas `art()` e `scene()`.
- Preços, depoimentos, avaliações e números são exemplos.
- É um protótipo visual: carrinho, cupom e frete são simulados. A loja real roda na Nuvemshop.
