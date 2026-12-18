# Kia Estúdio — GitHub Pages

Site do Kia Estúdio em HTML, CSS e JavaScript, publicado em `https://kiaestudio.github.io/Kia/`. A página usa Jekyll, que já é suportado pelo GitHub Pages quando a origem é uma branch. O Jekyll monta automaticamente a galeria a partir das fotos nas pastas abaixo. Não há servidor, banco de dados ou token de API para manter.

## Publicar esta versão

1. Envie **o conteúdo desta pasta `KiaStudio/`** para a raiz da branch `main` do repositório `KiaEstudio/Kia`. Os arquivos `index.html`, `styles.css`, `script.js`, `_config.yml`, a pasta `_includes/` e a pasta `assets/` devem ficar lado a lado na raiz.
2. **Exclua o arquivo `.nojekyll` que está no repositório atual.** Ele impede que o GitHub Pages interprete as instruções que criam os cards automaticamente.
3. Em **Settings → Pages**, use **Deploy from a branch**, branch `main` e pasta `/ (root)`. O `index.html` começa com front matter do Jekyll e `_config.yml` define o subdiretório `/Kia`.
4. Depois do processamento, confira `https://kiaestudio.github.io/Kia/`, a capa em `/Kia/assets/hero-kia.jpeg` e o retrato em `/Kia/assets/thalita-greyce.jpeg`.

Copiar só `index.html`, `styles.css` e `script.js` deixa as fotos quebradas. É preciso enviar as pastas, inclusive os arquivos SVG provisórios e os dois JPEG recebidos.

## Adicionar fotos ao portfólio

Envie uma ou várias fotos diretamente para a pasta do projeto no GitHub. Após o commit, o GitHub Pages reconstrói a página: a coleção aparece com uma capa e a contagem de fotos; ao abrir, as imagens são mostradas de 12 em 12 e cada uma abre no lightbox. **Não é necessário editar `index.html` nem preencher um manifesto.** A capa é a primeira foto da pasta. Pastas vazias não aparecem no portfólio; sua coleção surgirá quando receber a primeira imagem.

| Marca ou tipo de trabalho | Pasta no repositório |
| --- | --- |
| Track & Field | `assets/portfolio/marcas/track-field/` |
| Panda Pool | `assets/portfolio/marcas/panda-pool/` |
| Talentos | `assets/portfolio/marcas/talentos/` |
| Psicologia Solaris — evento de psicologia | `assets/portfolio/marcas/psicologia-solaris/` |
| Casamentos e eventos | `assets/portfolio/casamentos-eventos/` |
| Eventos sociais | `assets/portfolio/eventos-sociais/` |
| Retratos com essência | `assets/portfolio/ensaios/retratos-com-essencia/` |
| Ensaios infantis e família | `assets/portfolio/ensaios/infantil/` |
| Nosso estúdio | `assets/portfolio/ensaios/nosso-estudio/` |
| Ensaios de 15 anos | `assets/portfolio/ensaios/15-anos/` |
| Design publicitário | `assets/portfolio/design-publicitario/` |
| Social media | `assets/portfolio/social-media/` |

**Formatos aceitos:** `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` (a extensão pode estar em maiúsculas). Use nomes simples, como `panda-pool-campanha-01.webp`, e comprima as fotos antes do envio. Arquivos HEIC/RAW não são exibidos: exporte para JPEG ou WebP. Para trocar uma foto, substitua ou remova o arquivo antigo na mesma pasta. Os cards seguem a ordem dos arquivos no build; nomes com `01-`, `02-` ajudam a organizá-los.

O **Lojão dos Presentes Janga** aparece somente na faixa de marcas atendidas; não há coleção nem fotos dessa marca no portfólio. O envio de novas imagens ao Google Drive, por si só, não atualiza este site. Para publicar uma foto nova, envie o arquivo para a pasta correspondente no repositório GitHub. Isso dispara a atualização do GitHub Pages sem reprocessar as fotos que já estão no site.

A imagem de abertura está em `assets/hero-kia.jpeg` e o retrato em `assets/thalita-greyce.jpeg`. Esses arquivos são fixos: substitua-os pelos mesmos nomes se desejar trocá-los. O texto do perfil da Thalita está na seção `#sobre` do `index.html`.

## Como funciona

`index.html` usa `_includes/portfolio-collection.html` e `_includes/portfolio-panel.html` para percorrer os `site.static_files` do Jekyll. Apenas imagens com as extensões acima, na pasta de cada grupo, são exibidas. As coleções podem ser acessadas diretamente pelo endereço com `#colecao-...`; o botão Voltar do navegador retorna à lista. O filtro atua sobre as coleções, enquanto o botão "Ver mais fotos" mostra 12 fotos por vez dentro da coleção. O lightbox e a rolagem usam recursos nativos do navegador. Os links de WhatsApp recebem o serviço ou pacote escolhido e o formulário abre a mensagem pronta para o visitante confirmar o envio.

Para testar o resultado completo localmente é preciso executar um build Jekyll ou verificar o site no GitHub Pages, pois abrir o HTML diretamente não processa os comandos `{% ... %}`. Em um projeto futuro com outro nome de repositório, atualize `baseurl` em `_config.yml`.

## Exemplo ao vivo

`/exemplo-galeria/` é uma demonstração separada do portfólio principal. Ela lê quatro arquivos de duas pastas em `assets/portfolio/exemplo-galeria/` usando o mesmo include da galeria real. As duas fotos fornecidas para a abertura e o perfil foram repetidas apenas para ilustrar múltiplos cards, filtros e lightbox; não são quatro trabalhos distintos. A página não é indexada e não aparece na navegação do site.
