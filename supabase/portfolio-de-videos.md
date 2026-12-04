# Ativar o portfólio de vídeos

1. No projeto Supabase do Connecx, aplique `supabase/migrations/20261204000100_video_portfolio.sql` pelo SQL Editor ou pelo fluxo de migrações do projeto. A tabela começa vazia.
2. Em **Authentication → Users**, copie o UUID da conta que já usa para acessar `/admin`. Execute o SQL abaixo substituindo o UUID. Repita para cada conta que deve gerenciar vídeos.
3. Saia do painel e entre novamente para atualizar a sessão. No painel, abra **Edição de Vídeos → Novo vídeo**. Preencha o título e o link. Categoria, descrição e capa são opcionais.
4. Marque **Publicar no site** quando estiver pronto. A página pública fica em `/edicao-de-videos`. As posições menores aparecem primeiro. Em caso de empate, o cadastro mais antigo aparece primeiro.

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
  || '{"connecx_video_admin": true}'::jsonb
where id = 'UUID_DA_CONTA'
returning id;
```

A página usa as variáveis `SUPABASE_URL` e `SUPABASE_ANON_KEY` que o projeto já utiliza. A regra de acesso do Supabase mostra apenas vídeos publicados aos visitantes e reserva os rascunhos e as alterações às contas autorizadas.

## Links de vídeo

- **YouTube** aceita links comuns, compartilhados e Shorts. Use um vídeo público ou não listado com incorporação habilitada.
- **Vimeo** aceita links de vídeo públicos e não listados. Para vídeos não listados, mantenha o trecho de privacidade no link e permita a incorporação no domínio do site.
- **MP4 e WebM** aceitam links HTTPS diretos a arquivos, inclusive a objetos de um bucket público do Supabase Storage. No Supabase, abra **Storage**, envie o vídeo já editado a um bucket público, copie a URL pública do arquivo e cole em **Link do vídeo** no Connecx. Escolha o formato vertical para peças em 9:16. Ao salvar com **Publicar no site** marcado, a página passa a exibir o vídeo na próxima visita. O player usa o arquivo hospedado no Storage.
- **Capa** aceita o link HTTPS direto de uma imagem. Na ausência de capa, os vídeos do YouTube usam a miniatura da plataforma.

Salvar como rascunho ou despublicar retira o cadastro da galeria. A visibilidade do arquivo ou do vídeo na origem é controlada pela hospedagem escolhida.
