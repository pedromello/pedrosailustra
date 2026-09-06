export const artist = {
  name: 'Pedro Sá',
  role: 'Ilustrador de livros infantis',
  instagram: 'https://www.instagram.com/pedrosailustra/',
  behance: 'https://www.behance.net/pedrosailustra',
  email: 'pedrosailustrart@gmail.com',
};

export function localPath(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export const projects = [
  { slug: 'ilustracao-infantil', title: 'Os Grandes Amigos de Léo', originalTitle: 'Childrens Book Illustration', category: 'Ilustração infantil', image: 'descobertas.webp', alt: 'Crianças lendo e conversando em uma sala de aula colorida.', source: 'https://www.behance.net/gallery/248880029/Childrens-Book-Illustration', description: 'Livros, conversas e descobertas. Uma cena de infância contada com cores vivas e personagens cheios de expressão.', color: '#f6d962' },
  { slug: 'o-espelho-da-identidade', title: 'O Espelho da Identidade', originalTitle: 'O Espelho da Identidade', category: 'Livro infantil', image: 'espelho.webp', alt: 'Criança de cabelo roxo acordando entre bichinhos de pelúcia, com pássaros na janela.', source: 'https://www.behance.net/gallery/249954245/O-Espelho-da-Identidade', description: 'Um quarto, muitos companheiros e um novo dia. Texturas e pequenos detalhes convidam a olhar a cena de perto.', color: '#eee6fb' },
  { slug: 'foguetes-na-mente', title: 'Foguetes na Mente, Sorriso Valente', originalTitle: 'Foguetes na Mente, Sorriso Valente', category: 'Livro infantil', image: 'foguetes.webp', alt: 'Criança e adulto em uma aventura na floresta com dinossauros coloridos.', source: 'https://www.behance.net/gallery/237391825/Foguetes-na-Mente-Sorriso-Valente', description: 'A imaginação abre caminho para uma aventura entre árvores, cipós e dinossauros. Uma ilustração que transforma a leitura em descoberta.', color: '#d4e5be' },
  { slug: 'caramelo', title: 'Caramelo', originalTitle: 'Caramelo', category: 'Projeto pessoal', image: 'caramelo.webp', alt: 'Menino com mochila e cachorro caramelo em uma paisagem de montanhas e cachoeira.', source: 'https://www.behance.net/gallery/237545257/Caramelo', description: 'Um menino, um cachorro e uma paisagem para explorar. A amizade ganha espaço entre verdes intensos e um céu azul.', color: '#c4eeee' },
  { slug: 'nao-estas-a-exagerar', title: 'Não estás a exagerar?', originalTitle: 'Não estás a exagerar?', category: 'Livro infantil', image: 'exagerar.webp', alt: 'Dois pequenos personagens de insetos se abraçam junto a uma árvore em aquarela.', source: 'https://www.behance.net/gallery/226260079/Nao-estas-a-exagerar', description: 'Um abraço em escala pequenina. Traços delicados e a leveza da aquarela dão vida a esse encontro.', color: '#f3e2c5' },
  { slug: 'caca-ao-tesouro', title: 'Caça ao Tesouro', originalTitle: 'Projeto Pessoal - Livro Infantil', category: 'Projeto pessoal', image: 'tesouro.webp', alt: 'Três pequenos piratas em um navio, sob uma faixa com o título Caça ao Tesouro.', source: 'https://www.behance.net/gallery/202857879/Projeto-Pessoal-Livro-Infantil', description: 'Pequenos piratas, mar aberto e uma aventura pela frente. Projeto pessoal de ilustração para livro infantil.', color: '#c4e6f2' },
];
