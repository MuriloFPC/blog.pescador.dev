# Regras do Blog Darvit

Este arquivo contém as diretrizes para a criação de novos posts no blog, garantindo consistência e qualidade.

Este repo é publico, não pode ter nenhum dado sensivel hardcoded
## 🏷️ Tags Permitidas
Sempre utilize apenas as tags listadas abaixo. Se precisar de uma nova tag, ela deve ser adicionada a esta lista primeiro.

- `segurança`
- `nextjs`
- `react`
- `tailwind`
- `css`
- `frontend`
- `carreira`
- `web`
- `aws`
- `typescript`
- `node`

## 📝 Regras de Validação de Posts
As seguintes regras são verificadas automaticamente via `npm test` antes de cada deploy:

1. **Títulos Únicos**: Não é permitido criar posts com títulos idênticos a posts existentes.
2. **Padrão de Tags**: Todas as tags devem estar na lista de permitidas acima.
3. **Formatação de Tags**: Devem ser simples (letras minúsculas, números e hífens) e com os acentos corretos (ex: `segurança`).

## 🚀 Como Criar um Novo Post
1. Crie um arquivo `.mdx` em `content/posts/`.
2. Adicione o frontmatter seguindo o exemplo:
   ```md
   ---
   title: "Título do Post"
   description: "Breve descrição"
   date: "YYYY-MM-DD"
   tags: ["tag1", "tag2"]
   ---
   ```
3. Execute `npm test` localmente para garantir que tudo está correto antes do push.

## 📊 Google Analytics
O blog está configurado para usar o Google Analytics via `@next/third-parties`.
Para ativar, adicione a variável `NEXT_PUBLIC_GA_ID` no seu ambiente (Vercel ou arquivo `.env.local`).
Exemplo: `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`
