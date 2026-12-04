# Cantina Alere — pedidos

Cada tela tem o seu endereço:

| Tela | Arquivo | Quem usa |
|---|---|---|
| Aluno | `index.html` | celular dos alunos |
| Pais | `pais.html` | celular dos pais |
| Totem | `totem.html` | tablet/monitor do totem |
| Cozinha | `cozinha.html` | tablet da cozinha |
| TV | `tv.html` | TV com pedidos prontos |
| Dono | `dono.html` | só o dono (PIN) |

## Banco de dados (Supabase)

1. Crie um projeto em supabase.com.
2. SQL Editor → New query → cole `banco.sql` → Run.
3. Project Settings → API: copie o Project URL e a chave `anon public` para `config.js`.

Sem isso o site roda em modo demonstração (cada aparelho só vê os próprios pedidos).
