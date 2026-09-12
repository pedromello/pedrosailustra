# Pedro Sá — portfólio de ilustração infantil

Portfólio em Astro 7, inspirado na arquitetura de [pedromello/pedro.tec.br](https://github.com/pedromello/pedro.tec.br), com identidade visual própria para o artista. A revisão local de setembro apresenta 31 artes em uma vitrine contínua, em ordem misturada, com ampliação, biografia, e-mail e redes sociais. Páginas estáticas e JavaScript mínimo para o visualizador, sem servidor de aplicação ou banco de dados.

**Atualização de setembro de 2026:** vitrine com 31 artes, apresentação do artista e versões em português, inglês, espanhol e francês. Veja [a seleção de obras](docs/vitrine-local.md) e [a configuração de idiomas](docs/i18n.md).

**Site:** https://pedromello.github.io/pedrosailustra/

## Desenvolvimento

Node.js 22.12 ou superior.

```sh
npm ci
npm run dev
```

Astro informa o endereço local. Para iniciar em segundo plano: `npm run dev -- --background`. Para encerrar: `npm run astro -- dev stop`.

```sh
npm run build
npm run check:build
npm run preview
```

O workflow configura `SITE_URL` e `BASE_PATH` com os valores reais do GitHub Pages. Isso mantém imagens, links internos e URLs canônicas funcionando sob `/pedrosailustra/`, e permite trocar para domínio próprio depois. O sitemap só é gerado quando há origem de produção configurada.

## Atualizar conteúdo

O site também tem versões completas em português, inglês, espanhol e francês, com seletor e detecção da preferência do navegador. Veja [configuração e manutenção de i18n](docs/i18n.md). Os textos ficam em `src/i18n/pt.json`, `en.json`, `es.json` e `fr.json`; as traduções das descrições das artes ficam em `src/i18n/artworks.json`.

- `src/data/site.ts`: nome, e-mail, Instagram e Behance.
- `docs/artwork-selection.json`: seleção, textos alternativos e ordem visual das 31 artes.
- `src/data/artworks.json`: dados gerados das versões de exibição e dimensões.
- `public/images/artes/`: somente cópias WebP do portfólio local enviado pelo artista.
- `src/styles/global.css` e `src/styles/gallery.css`: identidade, layout e responsividade.
- `docs/asset-sources.json`: proveniência das imagens utilizadas.

Para atualizar o acervo, ajuste a seleção e rode `npm run import:portfolio -- "CAMINHO/MEU PORTFÓLIO"`. O importador preserva os originais e gera os tamanhos WebP. Ao alterar a quantidade ou a ordem, ajuste também `rowLengths` na home e a expectativa de quantidade no verificador. Faça build e confira a prévia. A atualização da vitrine e dos quatro idiomas foi autorizada pelo usuário em 12 de setembro de 2026.

E-mail e redes foram confirmados no portfólio público do artista. O botão de e-mail abre o aplicativo de correio do visitante; o site não envia nem armazena mensagens. Não há formulário com envio simulado. Textos de apresentação são proposta editorial para este protótipo. Nenhuma ilustração foi gerada por IA.

## Publicação e privacidade

Cada push para `main` gera a versão estática, confere links e imagens e publica com GitHub Actions. Pull requests validam o build sem publicar. Em **Settings → Pages**, a origem deve ser **GitHub Actions**.

O repositório foi criado **privado** e o GitHub aceitou habilitar Pages. O **site e as imagens entregues ao navegador são públicos**, mesmo com código privado. O amigo pode abrir o link do site sem acesso ao repositório. Para editar o código privado, ele precisa ser convidado como colaborador.

## Imagens no GitHub

Sim, faz sentido para este portfólio. A galeria escolhe versões WebP responsivas e carrega imagens abaixo da dobra sob demanda; a versão maior só é carregada ao ampliar. Nenhuma imagem é buscada no Behance. Fontes também são locais. Consulte [a revisão atual](docs/vitrine-local.md) e [a análise de hospedagem](docs/arquitetura-e-imagens.md).

## Créditos e direitos

Ilustrações de **Pedro Sá**, fornecidas pelo usuário na pasta local enviada pelo ilustrador em setembro de 2026. Todos os direitos das obras e dos livros permanecem com seus titulares; não há licença de redistribuição independente, revenda ou uso em outros projetos. O código foi escrito para este portfólio; a estrutura técnica e o workflow tomam como referência o projeto fornecido pelo usuário. Não foram copiados os artigos, fotos, marca pessoal, domínio ou identificadores de analytics do portfólio tech.

As fontes Fraunces e Manrope são distribuídas via Fontsource sob SIL Open Font License; seus pacotes incluem as licenças.
