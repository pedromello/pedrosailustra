# Arquitetura e imagens

## O que o portfólio tech usa

Análise do repositório `pedromello/pedro.tec.br`, branch main, em 06/09/2026:

- Astro 7.2.6 no lockfile, saída estática, componentes `.astro`, CSS próprio e TypeScript.
- Layout central em `src/layouts/BaseLayout.astro`; páginas em `src/pages`.
- Artigos em Markdown, validados por collections com Zod, com rotas dinâmicas pré-geradas.
- Imagens em `public`, copiadas ao build. Integração de sitemap e feed RSS para o blog.
- GitHub Actions executa `npm ci`, gera `dist` e publica no GitHub Pages; `public/CNAME` aponta ao domínio próprio.
- Há importador WordPress e consentimento de analytics específicos daquele site.

Fontes: [package.json](https://github.com/pedromello/pedro.tec.br/blob/main/package.json), [configuração Astro](https://github.com/pedromello/pedro.tec.br/blob/main/astro.config.mjs), [workflow](https://github.com/pedromello/pedro.tec.br/blob/main/.github/workflows/deploy.yml).

## O que foi aplicado ao portfólio de arte

Mantida a mesma arquitetura Astro estática, o layout compartilhado, o CSS próprio e a publicação por Actions. O conteúdo visual substitui o blog: seis projetos geram suas páginas a partir de dados separados dos componentes. Sem necessidade de React ou backend para galeria e contato por e-mail/redes. O projeto não importa identidade, domínio, blog ou analytics do site anterior.

O `base` vem do Pages, evitando o erro comum de imagens apontarem para `/images/` quando o site está sob `/pedrosailustra/`. O protótipo adapta a composição por media queries; imagens têm dimensões declaradas, e obras internas são exibidas sem corte. A home utiliza recortes de apresentação. As páginas são navegáveis sem JavaScript.

## Hospedar as imagens no GitHub faz sentido?

**Sim, para esta escala.** Guardar as cópias de exibição em `public/images` e publicar com Pages é simples, versionado e dispensa outro fornecedor. Não usar URLs `raw.githubusercontent.com` nem hotlinks do Behance: são os arquivos da própria publicação que atendem os visitantes.

Recomendações práticas (metas do projeto, não limites oficiais):

- WebP/AVIF, geralmente entre 100 e 350 KB por cena; dimensionar pela exibição real.
- Guardar arquivos de impressão, PSD, TIFF e originais pesados em backup separado.
- Evitar substituir centenas de imagens pesadas frequentemente: o histórico Git acumula versões.
- Manter créditos, fonte e autorização de uso de cada obra no acervo.

Limites oficiais consultados: Pages publica sites de até **1 GB**, tem limite flexível de **100 GB de tráfego mensal** e limite de **10 minutos por deploy**. São limites muito acima deste protótipo; não são metas para tamanho de página. [Documentação GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

Pages está disponível para repositórios públicos no Free e também privados em planos Pro/Team/Enterprise. O GitHub aceitou Pages no repositório privado criado nesta conta. A privacidade do repositório não torna as imagens do site público privadas. [Disponibilidade do Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).

## Quando separar a hospedagem

Considerar armazenamento de objetos/CDN ou uma plataforma de imagens quando houver acervo grande, muitas atualizações, necessidade de upload pelo artista sem Git, versões responsivas automáticas, vídeo ou muito tráfego. Isso pode ser feito depois: os registros dos projetos concentram as referências às imagens.

O Astro também permite mover imagens para `src/assets` e gerar formatos e tamanhos durante o build. Aqui foram mantidas cópias WebP já otimizadas em `public` para simplificar a atualização pelo GitHub. [Imagens no Astro](https://docs.astro.build/en/guides/images/) e [Astro no Pages](https://docs.astro.build/en/guides/deploy/github/).
