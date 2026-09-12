# Vitrine — revisão local de 7 de setembro de 2026

Registro da seleção local de 7 de setembro. Esta vitrine integra a atualização com quatro idiomas cuja publicação foi autorizada pelo usuário em 12 de setembro de 2026.

## Seleção

Foram analisados os 31 PNGs da pasta `MEU PORTFÓLIO` enviada pelo ilustrador. Todos estão na vitrine, em ordem visual fixa e misturada. As pastas de origem são registradas apenas para manutenção e não aparecem como categorias, projetos ou legendas na interface.

A sequência alterna cenas de diferentes livros, imagens quadradas, capas e panoramas. As imagens são exibidas inteiras, sem corte nem alteração da arte. As capas enviadas também foram mantidas como imagens. A abertura do site é curta para dar espaço imediato à vitrine.

## Navegação

- Uma galeria contínua, sem páginas de projetos.
- Clique numa arte para ampliar. Setas na tela ou no teclado percorrem a seleção; Escape ou Fechar volta à mesma posição da galeria.
- Sem JavaScript, os links continuam abrindo os arquivos das imagens.
- Apresentação, e-mail, Instagram e Behance permanecem disponíveis.

## Arquivos

`docs/artwork-selection.json` registra a seleção e a ordem; `src/data/artworks.json` contém as versões de exibição e textos alternativos. `docs/asset-sources.json` registra o caminho relativo e SHA-256 de cada original. Não há imagens extraídas do Behance nesta revisão.

O importador cria versões WebP de 640 e 1200 px de largura e uma versão de ampliação limitada a 2200 px. Preserva a proporção e não amplia arquivos pequenos. Os 93 arquivos juntos ocupam cerca de 13,95 MiB; a página escolhe um tamanho responsivo por arte, carrega as imagens abaixo da dobra sob demanda e carrega a versão ampliada apenas ao abrir o visualizador. Os PNGs originais continuam intactos fora do repositório.

Para reproduzir, na pasta do projeto:

```sh
npm run import:portfolio -- "CAMINHO/MEU PORTFÓLIO"
npm run build
npm run check:build
```

Os textos e documentos antigos sobre a seleção inicial do Behance são históricos. Esta revisão e o manifesto atual definem o acervo válido.

## Verificação desta revisão

- Conferência visual das 31 imagens e correspondência exata entre os originais da pasta e o manifesto.
- Build local concluído: somente home e 404; 80 referências locais e 93 WebP verificados, sem imagens antigas na saída.
- Layout emulado em 320, 384, 768 e 1440 px, sem rolagem horizontal; 31 artes presentes.
- Abertura do visualizador, avanço por botão, retorno por seta do teclado, fechamento por Escape e restauração de foco conferidos no navegador. Arte panorâmica ampliada conferida em 320 px.
- Servidor local mantido em execução para revisão. GitHub e site publicado não foram alterados.
