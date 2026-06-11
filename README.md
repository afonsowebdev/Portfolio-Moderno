# Portfólio — Francisco Afonso

Site de portfólio em **HTML, CSS e JavaScript puro** (sem build, sem dependências).
Pronto para deploy estático em Netlify, Vercel, GitHub Pages, etc.

---

## 📁 Estrutura do projeto

```
portfolio/
├── index.html              ← página principal (hero, sobre, projetos, serviços, skills, contato)
├── hero-explorations.html  ← 3 direções de hero lado a lado (para escolher)
├── css/
│   ├── base.css            ← tokens de design (cores, fontes, espaçamento), reset, tipografia, botões
│   └── sections.css        ← estilos de cada seção + responsivo
├── js/
│   ├── i18n.js             ← dicionário PT/EN + troca de idioma + modo escuro (com persistência)
│   └── main.js             ← nav, scroll-spy, reveals, filtro de skills, menu mobile, validação do form
└── assets/
    └── img/                ← (opcional) coloque aqui suas imagens locais — ver nota abaixo
```

---

## 🎨 Sistema de design

| Token        | Valor |
|--------------|-------|
| Tipografia   | **Space Grotesk** (display/corpo) + **JetBrains Mono** (detalhes técnicos) |
| Tinta        | `#0b0b0c` |
| Papel        | `#ffffff` / `#f5f5f3` |
| Acento       | Azul elétrico `#2a4cff` |
| Superfície escura | `#0b0b0c` (seções de projeto e contato) |

Todos os valores estão centralizados em `css/base.css` (`:root`). Para mudar a cor de acento,
altere apenas a variável `--blue`.

### 🌙 Modo escuro & 🌐 Idiomas (PT/EN)

- **Tema:** botão no topo (ícone de contraste). Alterna claro/escuro, **respeita a preferência
  do sistema** na primeira visita e **lembra a escolha** (`localStorage`). Sem flash ao recarregar.
  O tema inteiro é controlado por `:root[data-theme="dark"]` em `css/base.css`.
- **Idioma:** botão **EN/PT** no topo. Os textos vivem em `js/i18n.js` (dicionário `pt`/`en`).
  Para editar/adicionar uma tradução, mude o valor da chave correspondente nos dois idiomas.
  Para tornar um novo texto traduzível, adicione `data-i18n="chave"` (ou `data-i18n-html` /
  `data-i18n-ph` para HTML / placeholders) no elemento e a chave no dicionário.

---

## 🚀 Como rodar localmente

Como é HTML estático, basta abrir o `index.html` no navegador. Para evitar bloqueios de CORS
(fontes/recursos), prefira um servidor local:

```bash
# Python 3
python -m http.server 5500

# ou Node (npx)
npx serve .
```

Depois acesse `http://localhost:5500`.

---

## ☁️ Deploy

### Netlify (arrastar e soltar)
1. Acesse [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arraste a pasta inteira do projeto.
3. Pronto — o site fica online em segundos.

### Netlify / Vercel via Git
- Faça push do projeto para um repositório.
- Conecte o repositório. **Build command:** _(vazio)_ · **Publish directory:** `.` (raiz).

### GitHub Pages
- Suba os arquivos no repositório, em Settings → Pages selecione o branch e a pasta raiz.

---

## 🖼️ Nota sobre as imagens

As imagens (foto de perfil, sobre, e os 3 projetos) hoje apontam para URLs públicas do seu
site atual (`https://fafonso.netlify.app/assets/img/...`), então **funcionam imediatamente
no deploy** sem nenhum passo extra.

Para deixar o projeto 100% autossuficiente (recomendado):
1. Baixe as imagens e coloque-as em `assets/img/`.
2. Em `index.html` e `hero-explorations.html`, troque os endereços
   `https://fafonso.netlify.app/assets/img/...` por caminhos locais, ex.: `assets/img/foto-perfil.png`.

---

## ✏️ Conteúdo fácil de editar

- **Projetos:** bloco `<article class="proj">` em `index.html` — duplique para adicionar mais.
- **Skills:** bloco `<div class="skill" data-cat="front|back">` — o `--lvl` controla a barra.
- **Contato:** links e formulário na seção `#contact`. O form valida no cliente; para enviar
  de verdade, conecte a um serviço como Netlify Forms, Formspree ou EmailJS.

© Francisco Ngonde Afonso
