# Pedro Sá — portfólio de ilustração infantil

Protótipo em Astro 7, inspirado na arquitetura de [pedromello/pedro.tec.br](https://github.com/pedromello/pedro.tec.br), com identidade visual própria para o artista. Home, seis páginas de projetos, biografia, e-mail e redes sociais. HTML e CSS estáticos, sem servidor de aplicação, banco de dados ou JavaScript de interface em produção.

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

- `src/data/site.ts`: nome, e-mail, Instagram, Behance, títulos, descrições e lista de projetos.
- `src/data/details.ts`: galerias de cada projeto, créditos, textos alternativos e dimensões.
- `public/images/`: imagens WebP locais, versionadas junto com o código.
- `src/styles/global.css`: cores, tipografia, layout e responsividade.
- `docs/asset-sources.json`: proveniência das imagens utilizadas.

Para adicionar uma obra, salve uma imagem otimizada em `public/images`, acrescente um registro em `projects` e uma galeria com o mesmo slug em `details`. Descreva as imagens no campo `alt`. Faça build e confira o site antes de enviar para `main`.

E-mail e redes foram confirmados no portfólio público do artista. O botão de e-mail abre o aplicativo de correio do visitante; o site não envia nem armazena mensagens. Não há formulário com envio simulado. Textos de apresentação são proposta editorial para este protótipo. Nenhuma ilustração foi gerada por IA.

## Publicação e privacidade

Cada push para `main` gera a versão estática, confere links e imagens e publica com GitHub Actions. Pull requests validam o build sem publicar. Em **Settings → Pages**, a origem deve ser **GitHub Actions**.

O repositório foi criado **privado** e o GitHub aceitou habilitar Pages. O **site e as imagens entregues ao navegador são públicos**, mesmo com código privado. O amigo pode abrir o link do site sem acesso ao repositório. Para editar o código privado, ele precisa ser convidado como colaborador.

## Imagens no GitHub

Sim, faz sentido para este portfólio. Os arquivos já são WebP e leves, as páginas internas carregam imagens adicionais sob demanda e não há chamadas ao Behance para exibir as obras. Fontes também são servidas pelo próprio site. Consulte [a análise e recomendações](docs/arquitetura-e-imagens.md).

## Créditos e direitos

Ilustrações de **Pedro Sá**, obtidas do portfólio público indicado pelo solicitante para este protótipo. Todos os direitos das obras e dos livros permanecem com seus titulares; não há licença de redistribuição independente, revenda ou uso em outros projetos. O código foi escrito para este portfólio; a estrutura técnica e o workflow tomam como referência o projeto fornecido pelo usuário. Não foram copiados os artigos, fotos, marca pessoal, domínio ou identificadores de analytics do portfólio tech.

As fontes Fraunces e Manrope são distribuídas via Fontsource sob SIL Open Font License; seus pacotes incluem as licenças.
