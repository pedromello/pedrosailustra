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
