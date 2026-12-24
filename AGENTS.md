# Vitrine no Codex

Antes de trabalhar, leia o `CLAUDE.md` da raiz em UTF-8. As regras da dona e
as convenções desse arquivo também valem para o Codex. Mantenha uma única
descrição detalhada do projeto enquanto os dois assistentes coexistirem.

## Limites desde a primeira leitura

- Nunca abra, exiba, pesquise ou edite `.env.local`. Consulte apenas
  `.env.example` com valores fictícios. Não use a chave de serviço.
- Não faça stage, commit, push, deploy ou operações externas, inclusive
  `npm run keep-alive`. Preserve as alterações locais da dona.
- Nunca execute SQL, inclusive por MCP ou CLI. Antes de propor mudanças de
  banco, leia também `supabase/CLAUDE.md`. Crie um arquivo novo com o próximo
  número livre. A dona aplica manualmente. Nunca deduza o estado de produção
  pela presença dos arquivos nem recomende reaplicar a sequência.
- Só use serviços gratuitos. Antes de instalar uma dependência, informe
  nome, finalidade e tamanho e aguarde aprovação.

## Ambiente confirmado pela dona

- A prévia local usa o mesmo Supabase de produção. Não teste gravações
  com dados reais. Abrir uma categoria conectada pode disparar sincronização
  e abrir a Lixeira pode apagar registros vencidos. Prefira testes puros
  e dados simulados para verificar esses fluxos.
- O push para a branch de produção dispara deploy automático na Vercel.
  A dona faz o push e testa no site publicado.
- Na transição para o Codex, a dona confirmou as migrações até a 49.
  A aplicação da 50 (modo visitante) ficou sem confirmação. Consulte
  o registro no guia local antes de retomar esse assunto.
- Conectar GitHub, Supabase ou Vercel não autoriza alterações remotas,
  execução de SQL ou deploy. Mantenha as regras da dona.

## Como retomar

- Use o `README.md` para a experiência de uso. Para decisões técnicas e
  dependências dos SQLs, consulte o `GUIA-LOCAL.md` quando disponível.
  Esse guia é local e não deve entrar no Git.
- Para o modo visitante veja `lib/supabase/middleware.ts`, `app/page.tsx`,
  `lib/queries/public.ts`, `components/guest/` e `supabase/50_guest_mode.sql`.
  As listas antigas de migrações nos guias são parciais.
- Em `Claude outputs/`, o plano da rede de gostos, o documento de visualização
  e mapa e os protótipos HTML são referências históricas. Confira o código
  atual antes de tratar uma proposta antiga como tarefa pendente.
- Para a prévia local use `npm.cmd run dev` no Windows
  e a URL indicada pelo Next (normalmente http://localhost:3000).
- Ao fim de cada etapa, execute `npm.cmd run typecheck`, `npm.cmd run lint`
  e `npm.cmd run test`. Resuma em pt-BR e aguarde confirmação para avançar.
  Ao concluir uma fase, pare o servidor de desenvolvimento se estiver
  rodando, execute `npm.cmd run build` e restaure o estado anterior.
