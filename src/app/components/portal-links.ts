const blog = "https://blog.waldematica.com.br";

// O Blog de desenvolvimento usa a porta 3001 no fluxo local de conta.
export const accountBlogOrigin = process.env.NODE_ENV === "development"
  ? "http://localhost:3001"
  : blog;

export const portal = {
  enuncia: "https://enuncia.waldematica.com.br/",
  ferramentas: `${blog}/ferramentas/`,
  jogos: `${blog}/jogos/`,
  blog: `${blog}/`,
  ia: "https://ia.waldematica.com.br/",
  entrar: `${accountBlogOrigin}/entrar/`,
  cadastro: `${accountBlogOrigin}/criar-conta/`,
} as const;
