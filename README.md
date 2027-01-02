# Galeria da faculdade

Fotos e vídeos do curso de Estevam Souza, em cinco capítulos: https://galeria-estevam.vercel.app

- **Next.js 16**, sem banco. Lista e textos vêm de `www.estevamsouza.com.br/api/mcp/publico` (ferramenta `galeria`, só leitura) e se atualizam em até um minuto. Sem resposta, vale `lib/reserva.json` (`npm run reserva` antes de publicar). `/api/estado` diz a fonte.
- **Arquivos na VPS**, em `/opt/website/galeria`. As fotos passam por `/fotos/<arquivo>`, com cópia de 1 hora na Vercel; os vídeos vêm direto da VPS.
- **Para enviar, legendar, publicar ou excluir**: www.estevamsouza.com.br/admin/galeria, ou pelo agente (`listar_fotos`, `salvar_foto`, `salvar_capitulo`).
- As imagens ficam fora dos buscadores. Pedidos de retirada: `/privacidade`.
- Desenho: modelo "AIForge", o mesmo código de `vps/portal-site` (`components/secoes.tsx`, `app/globals.css`).
- Publicar: `pessoal/publicar-vercel.sh galeria` (projeto `galeria-estevam`). O projeto antigo, `galeria-fotos-faculdade`, está pausado na Vercel.
