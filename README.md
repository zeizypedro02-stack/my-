# 🌹 Mimos do Coração

Site institucional/loja para **Mimos do Coração** — Especialistas em Buquês e Box Personalizadas.

> *"Flores e mimos que encantam"*

---

## Sobre o projeto

Site one-page elegante e responsivo com paleta floral (rosa, dourado, creme), construído com **HTML, CSS e JavaScript puros** — sem dependências, sem build, fácil de hospedar em qualquer lugar.

## Estrutura

```
.
├── index.html      # Estrutura e conteúdo de todas as seções
├── styles.css      # Estilos, paleta floral e responsividade
├── script.js       # Menu mobile, animações, formulário → WhatsApp
└── README.md
```

## Seções

- **Hero** — apresentação da marca
- **Categorias** — Buquês, Orquídeas, Box, Noivas, Flores, Cestas Café
- **Promoções** — destaques com badge
- **Buquês** — catálogo com 4 produtos
- **Casamento** — buquês de noiva
- **Assinaturas** — planos semanal, mensal e noiva
- **Decorações** — galeria
- **Box Personalizadas** — Amor, Spa, Gourmet
- **Clientes Felizes** — depoimentos
- **Por que escolher** — diferenciais
- **Contato** — informações + formulário (envia para WhatsApp)
- **Footer** — links e redes sociais

## Como rodar localmente

Basta abrir `index.html` no navegador, ou rodar um servidor estático:

```bash
# com Python
python3 -m http.server 8000

# com Node (se tiver npx)
npx serve .
```

## Personalização rápida

1. **Telefone WhatsApp** — em `script.js` procure por `const phone = '';` e coloque o número (ex: `244900000000`).
2. **Endereço, telefone, e-mail** — edite a seção `#contato` no `index.html`.
3. **Cores** — variáveis no topo do `styles.css` (`:root`).
4. **Imagens reais** — substitua os placeholders coloridos das classes `.product__image` e `.gallery__item` por `<img>` quando tiver as fotos dos produtos.

## Hospedagem

O site é estático, funciona em:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Qualquer servidor web
