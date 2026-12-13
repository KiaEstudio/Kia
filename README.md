# Kia Estúdio — site para GitHub Pages

Site estático responsivo em HTML, CSS e JavaScript puro. Não requer build, npm, framework ou backend. Todos os arquivos internos são referenciados por caminhos relativos `./` para funcionar em `https://hewertonangelo.github.io/KiaStudio/`.

## Estrutura

```text
KiaStudio/
├── index.html             Conteúdo, seções, textos e links
├── styles.css             Identidade visual e responsividade
├── script.js              Menu, abas, filtros, lightbox e WhatsApp
└── assets/                Favicon e artes provisórias em SVG
```

## Publicação no repositório atual

1. Extraia o ZIP. Copie **o conteúdo da pasta `KiaStudio`** para a raiz da branch usada pelo GitHub Pages no repositório `hewertonangelo/KiaStudio`. O `index.html` deve ficar na raiz, ao lado de `styles.css`, `script.js` e da pasta `assets`.
2. Substitua os três arquivos de código existentes e adicione a pasta `assets`. Os arquivos antigos que não são citados pelo novo `index.html` podem permanecer, mas não são necessários para o funcionamento do site.
3. Em **Settings → Pages**, confira se a origem aponta para a branch e pasta onde está o `index.html` (por exemplo, `main` e `/ (root)`). Depois da publicação, abra `https://hewertonangelo.github.io/KiaStudio/` e atualize a página sem cache.
4. O site usa âncoras (`#sobre`, `#servicos`, `#portfolio`, `#contato`) dentro de uma página. Não há roteador ou regras extras de servidor.

## Substituir as artes provisórias

As imagens SVG são placeholders de design, identificadas visualmente. **Não representam fotografias de clientes nem a aparência real de Thalita.** Antes de divulgar o site, inclua fotos autorizadas, otimizadas em `.webp` ou `.avif`, na pasta `assets/` e atualize os atributos `src` e `alt` em `index.html`:

- Capa: `./assets/hero-editorial.svg` → foto real, por exemplo `./assets/capa.webp`.
- Fundadora: `./assets/thalita-placeholder.svg` → foto de Thalita.
- Portfólio: oito arquivos `./assets/portfolio-*.svg` → fotos/peças reais correspondentes. Mantenha `data-category`, `data-title` e `data-caption` dos botões de cada projeto coerentes com a imagem.

O lightbox usa automaticamente a mesma imagem do card. Não é preciso cadastrar cada foto no JavaScript. Os atributos `width` e `height` podem ser ajustados à proporção real para evitar deslocamento no carregamento. Reduza o tamanho dos arquivos antes de publicar; a página não depende de servidores de imagens externos.

## Editar serviços e pacotes

- Cada serviço é um link em `index.html` com `data-wa-service="Nome do serviço"`. O JavaScript inclui esse nome na mensagem do WhatsApp.
- Os pacotes têm uma lista `<ul>` de entregáveis e um comentário `EDITE AQUI` em cada card. Os itens atuais são descrições genéricas; ajuste duração, entregáveis, condições e preços somente quando aprovados. `data-wa-package` inclui o pacote escolhido na mensagem.
- A seção de clientes apresenta os nomes informados para o projeto. Use marcas e imagens somente com as permissões adequadas.
- O formulário monta uma mensagem e abre o WhatsApp: **não armazena nem envia dados a um servidor**. O visitante ainda precisa confirmar o envio no aplicativo.

## Funcionamento e acessibilidade

- Menu fixo e âncoras com rolagem nativa e compensação da altura do cabeçalho.
- Menu mobile não altera o `overflow` da página. O lightbox usa `<dialog>` nativo e sempre remove o bloqueio de rolagem no evento `close` (inclusive ao fechar com Escape).
- Abas navegáveis com setas, Home e End; filtros com `aria-pressed`; foco visível e preferência de movimento reduzido respeitada.
- Sem JavaScript, os três painéis de serviços continuam visíveis e os links de WhatsApp oferecem contato genérico. O formulário e a galeria interativa dependem de JavaScript.

Para abrir localmente, use um servidor estático na pasta **acima** de `KiaStudio`, por exemplo `python3 -m http.server 8000`, e acesse `http://localhost:8000/KiaStudio/`.
