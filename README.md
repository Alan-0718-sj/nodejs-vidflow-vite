## PROJECT

```bash

npm create vite@4.4.1

cd nodejs-vidflow-vite
npm install
npm run dev

```

```bash

npm run api-local   # terminal 1
npm run dev         # terminal 2

```

---

## [Projeto da aula anterior](https://cursos.alura.com.br/classpage/node-js-terminal-ambiente-desenvolvimento-front-end/task/144891)

> Você pode ir acompanhando o passo a passo do desenvolvimento do nosso projeto. Seguem os links do projeto da aula anterior:

- Vidflow sem o Vite: [baixar o projeto](https://github.com/alura-cursos/3519-nodejs-vidflow/archive/refs/heads/aula-4.zip) ou [acessar os arquivos do GitHub](https://github.com/alura-cursos/3519-nodejs-vidflow/tree/aula-4)
- Vidflow com o Vite: [baixar o projeto](https://github.com/alura-cursos/3519-nodejs-vidflow-vite/archive/refs/heads/aula-4.zip) ou [acessar os arquivos do GitHub](https://github.com/alura-cursos/3519-nodejs-vidflow-vite/tree/aula-4)

Bons estudos!

---

## [Preparando o ambiente: link do Gist do GitHub](https://cursos.alura.com.br/classpage/node-js-terminal-ambiente-desenvolvimento-front-end/task/144893)

No próximo vídeo, precisaremos obter algumas informações dos vídeos do Vidflow, e para isso precisaremos do link abaixo:

- https://gist.githubusercontent.com/antonio-evaldo/e8a63621b51c883931eb3fa3a3eca990/raw/12f5c46ee6dd00d03c051adadaf341e06452cea0/videos.txt

---

## [Preparando o ambiente: GitHub e Vercel](https://cursos.alura.com.br/classpage/node-js-terminal-ambiente-desenvolvimento-front-end/task/144897)

markdown_content = """# Preparando o ambiente: GitHub e Vercel

**Curso:** Node.js e terminal: dominando o ambiente de desenvolvimento front-end  
**Progresso:** 85%  
**Aula:** Aula 05 — Deploy do projeto (Atividade 7/15)  
**Fonte:** https://cursos.alura.com.br/classpage/node-js-terminal-ambiente-desenvolvimento-front-end/task/144897

---

### GitHub

Para realizar deploy do projeto no próximo vídeo, é necessário que você já tenha uma conta no [GitHub](https://github.com/).

Agora você precisa *subir o seu projeto para um repositório na sua conta*. Caso você não tenha familiaridade com Git e GitHub ou não saiba como fazer isso, você pode seguir esses artigos:

- [Iniciando um repositório com Git](https://www.alura.com.br/artigos/iniciando-repositorio-git);
- [Criando um repositório remoto em GitHub](https://www.alura.com.br/artigos/criando-repositorio-remoto-github).

**Extra:**

- Artigo: C[riando um repositório remoto em GitHub](https://www.alura.com.br/artigos/clonando-repositorio-git-github);
- AluraMais: [GitHub: diferentes maneiras de compartilhar seu projeto](https://cursos.alura.com.br/extra/alura-mais/github-diferentes-maneiras-de-compartilhar-seu-projeto-c2002).

E para se aprofundar em Git e o GitHub, recomendamos o curso:

- [Git e GitHub: compartilhando e colaborando em projetos](https://cursos.alura.com.br/course/git-github-compartilhando-colaborando-projetos).

### Vercel

Agora você precisa criar uma conta na [Vercel](https://vercel.com/) utilizando sua conta do GitHub como meio de autenticação. No próximo vídeo utilizaremos essa conta para realizar deploy do nosso projeto.

Você pode ler mais sobre a Vercel no artigo *[Heroku, Vercel e outras opções de cloud como plataforma](https://www.alura.com.br/artigos/heroku-vercel-outras-opcoes-cloud-plataforma)*.

---

## Progresso da Aula 05: Deploy do projeto (6/15)

- [x] 1. Projeto da aula anterior
- [x] 2. Preparando o ambiente: link do Gist do GitHub
- [x] 3. Criando uma prévia de produção (07 min)
- [x] 4. Para saber mais: Gists do GitHub
- [x] 5. Dinamizando o código para diferentes ambientes (10 min)
- [x] 6. Para saber mais: escalando as variáveis de ambiente
- [ ] **7. Preparando o ambiente: GitHub e Vercel** *(atual)*
- [ ] 8. Realizando deploy do projeto (06 min)
- [ ] 9. Testando o projeto para produção
- [ ] 10. Faça como eu fiz: práticas para deploy
- [ ] 11. Projeto final
- [ ] 12. O que aprendemos?
- [ ] 13. Recados finais
- [ ] 14. Conclusão (03 min)
- [ ] 15. Créditos
"""

filename = "preparando-o-ambiente-github-e-vercel.md"
with open(filename, "w", encoding="utf-8") as f:
    f.write(markdown_content)

print(f"Arquivo salvo com sucesso: {filename}")