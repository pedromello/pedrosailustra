# Validação do protótipo

Data: 06/09/2026.

## Navegador e responsividade

Inspeção visual e leitura do layout renderizado no navegador integrado Chromium do Codex:

| Largura CSS efetiva | Resultado |
| --- | --- |
| 320 px | Home e página de Léo sem overflow horizontal; navegação reorganizada e obras em uma coluna. |
| 390 px | Home e contato legíveis, sem overflow; link de contato rola até a seção correta. |
| 768 px | Grade com duas colunas, sem elementos ultrapassando a largura. |
| 1200 px | Composição desktop, imagens e fontes carregadas. |
| 1440 px | Home sem overflow; composição desktop preservada. |

Fluxos verificados: home → obra → voltar aos trabalhos; navegação até contato; destino `mailto:pedrosailustrart@gmail.com`; Instagram e Behance configurados a partir de fontes públicas. Não foram enviadas mensagens. Nenhum erro JavaScript registrado no teste da home. A inspeção visual levou ao ajuste de tamanho do título e preservação da marca em uma linha nos celulares, além de alvos de navegação de pelo menos 44 px de altura.

Os tamanhos foram emulados no navegador, não testados em aparelhos físicos nem em Safari/Firefox. A folha de estilo também respeita `prefers-reduced-motion` e oferece foco visível e link para pular ao conteúdo.

## Build

- Build Astro de produção concluído: 8 páginas (home, 6 projetos, 404).
- Verificadas 126 referências locais, incluindo links de navegação, fragmentos e assets, sob o caminho real `/pedrosailustra`.
- 12 imagens WebP presentes, todas abaixo de 1 MB e com texto alternativo.
- Saída completa: aproximadamente 1,89 MiB, incluindo imagens e fontes.
- Nenhum domínio ou identificador de analytics herdado do portfólio tech no HTML final.
- GitHub Actions repete build e verificação antes de cada deploy.
