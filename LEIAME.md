# StarNotes (versão independente)

## Como publicar
1. Descompacte o ZIP.
2. Envie TODOS os arquivos, juntos na mesma pasta, para uma hospedagem com HTTPS:
   - Netlify: entre em app.netlify.com/drop e arraste a pasta.
   - GitHub Pages: crie um repositório, envie os arquivos e ative Settings > Pages.
3. Abra o endereço gerado. No celular: menu do navegador > "Adicionar à tela inicial" ou "Instalar app".

Abrir o index.html direto do aparelho (file://) não serve: fotos e instalação precisam de HTTPS.

## Onde ficam os dados
No próprio navegador de cada aparelho. Não há conta nem sincronização entre aparelhos.
Limpar os dados do navegador apaga as notas. Faça backup com frequência.

## Trazer as notas do app atual
No app do Claude: menu > Backup > "Gerar e copiar backup".
No app novo: menu > Backup > cole o texto > "Restaurar o que falta".
O backup leva notas, cadernos e capas. NÃO leva fotos, imagens de fundo ou de capa, nem ajustes
(tema, cores, fonte). Cadernos privados precisam estar destrancados na hora de gerar.

## Arquivos
index.html (o app), local.js (armazenamento), sw.js (offline e fotos), manifest e ícones.
As fontes vêm do Google Fonts.
