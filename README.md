# Cantareira 3D no Lovable

A página é um único HTML estático, sem React e sem build. As bibliotecas 3D (three.js r128) vêm junto na pasta `vendor/`, então ela não depende de servidor externo. Se a pasta faltar, a página busca as bibliotecas no jsDelivr automaticamente.

## Passo a passo

1. Crie um projeto no Lovable com um prompt simples, por exemplo: "página em branco".
2. Conecte o projeto ao GitHub, pelo botão GitHub no Lovable. Ele cria e sincroniza o repositório.
3. No GitHub, abra o repositório e envie a pasta `public/cantareira/` inteira para `public/`. Use **Add file → Upload files** e arraste a pasta `cantareira`.
4. Volte ao Lovable e cole este prompt:

   > Não altere nenhum arquivo dentro de public/cantareira/. Faça a rota "/" redirecionar imediatamente para "/cantareira/" usando window.location.replace("/cantareira/") e remova qualquer outro conteúdo da página inicial.

5. Clique em **Publish**. O mapa fica em `https://SEU-PROJETO.lovable.app/cantareira/`.

## Depois de publicar, confira

- Abra o endereço no celular. A lista de trilhas deve aparecer na hora e o relevo 3D logo em seguida.
- Links diretos funcionam, por exemplo: `/cantareira/#trilha-da-pedra-grande` e `/cantareira/#cabucu`.
- Use o endereço com a barra no final (`/cantareira/`).

## Para atualizar no futuro

Substitua `public/cantareira/index.html` no GitHub. O Lovable sincroniza sozinho e é só publicar de novo.

- TanStack Start
- TypeScript
- React
- Tailwind CSS
