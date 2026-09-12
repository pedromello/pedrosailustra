# SEO e compartilhamento

Auditoria especializada e implementação em 12/09/2026. O foco é ilustração de livros infantis, preservando a apresentação e a vitrine aprovadas.

## Correções aplicadas

- Títulos e descrições estáticos em português, inglês, espanhol e francês identificam Pedro Sá, a profissão e os projetos no Brasil e na Europa.
- Open Graph e Twitter Cards incluem nome, descrição e o avatar enviado pelo proprietário. O JPG original tem 276 × 276 pixels; as tags declaram essas dimensões reais, MIME e texto alternativo traduzido. O formato `summary` solicita uma miniatura quadrada. Cada aplicativo decide a apresentação final.
- Os metadados estão no HTML inicial, inclusive no link principal, sem depender de JavaScript. A imagem usa URL HTTPS absoluta e pública.
- Dados estruturados `Person`, `WebSite` e `ProfilePage` associam o artista ao portfólio, Instagram e Behance, sem acrescentar credenciais ou clientes não confirmados.
- O sitemap lista somente as quatro páginas canônicas. As páginas de erro continuam com `noindex` e foram excluídas do sitemap.
- Canonical e hreflang são recíprocos. Português tem `pt-BR` e `pt`; inglês, espanhol e francês usam códigos genéricos. `x-default` aponta à entrada principal.

## Idiomas e hospedagem

A entrada principal contém HTML em português e canonical para `/pt/`. O navegador escolhe a versão pela preferência salva ou pelos idiomas do navegador. Os links explícitos `/pt/`, `/en/`, `/es/` e `/fr/` nunca redirecionam automaticamente. Não há coleta de geolocalização.

No GitHub Pages de projeto, um arquivo `/pedrosailustra/robots.txt` não controla o rastreamento: o endereço reconhecido seria `/robots.txt` na raiz do host. Não foi criado um arquivo ineficaz. O sitemap é vinculado no HTML e pode ser submetido pelo proprietário no Google Search Console:

https://pedromello.github.io/pedrosailustra/sitemap-index.xml

## Verificação e próximos passos

`npm run check:build`, com `SITE_URL` e `BASE_PATH` de produção, verifica os cinco pontos de entrada, metadados sociais, JSON-LD, traduções, imagem publicada sem transformação, canonical/hreflang, sitemap e as verificações existentes da galeria. O workflow executa essas validações antes do deploy.

Depois da publicação, validar as respostas HTTP e o HTML inicial em produção. WhatsApp e Telegram podem manter previews antigos em cache; as tags não obrigam atualização imediata. Títulos e snippets de busca também podem ser reescritos pelo buscador.

Como evolução editorial, páginas de projetos com nomes dos livros, contexto e créditos confirmados podem ampliar o conteúdo pesquisável. Isso exige informações do artista e não faz parte desta alteração. A configuração técnica não garante posição nos resultados ou exibição enriquecida.

## Referências da auditoria

- [Open Graph Protocol](https://ogp.me/)
- [Google: versões localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Google: sites multilíngues](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- [Google: robots.txt](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt)
- [Google: dados de páginas de perfil](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Schema.org: Person](https://schema.org/Person)
