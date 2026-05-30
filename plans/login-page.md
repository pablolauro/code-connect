# Plano: Página de Login (Code Connect)

## Context

O app `apps/web` é hoje um starter padrão do Vite + React 19. Precisamos construir a **página de
login** conforme o mockup (card escuro de duas colunas: banner à esquerda, formulário à direita).
Apesar de o `CLAUDE.md` descrever o projeto como "styled with Tailwind CSS" e exigir Atomic Design +
testes co-locados, **nada disso está instalado/configurado ainda**:

- `apps/web/package.json` não tem Tailwind, nem Vitest, nem react-router.
- Não existe a estrutura `src/components/{atoms,molecules,organisms,templates}` nem `src/pages`.
- `App.tsx` / `App.css` / `index.css` ainda são o boilerplate do Vite.

Portanto este trabalho **estabelece as fundações** (Tailwind v4, Vitest + Testing Library,
react-router) e entrega a página de login decomposta em Atomic Design, **desenhada para reuso** pela
futura página de cadastro (mesmo layout base, banner e campos diferentes).

Decisões confirmadas com o usuário:
- **Testes:** configurar Vitest + Testing Library e escrever 1 teste essencial por componente novo.
- **Rotas:** instalar `react-router-dom`, rota padrão `/login` + placeholder `/cadastro`; link
  "Crie seu cadastro!" já funcional.
- **Submit:** formulário controlado (`useState`) com handler stub (previne reload + loga valores),
  sem chamada de API.

Assets já presentes em `apps/web/public/`: `banner-login.png` (com o logo "code connect" já embutido),
`github.png`, `gmail.png`.

## Estratégia de reuso (Login ↔ Cadastro)

O `AuthTemplate` (card de 2 colunas) e todos os atoms/molecules são compartilhados. Para o cadastro,
no futuro, só serão criados `SignupForm` (organism) + `SignupPage` (page) + um `banner-cadastro.png`.
Nada do que for construído agora precisará ser reescrito.

```
AuthTemplate (banner + slot do formulário)  ← compartilhado
  └─ LoginForm (organism)        | futuro: SignupForm (organism)
       usa: FormHeader, FormField, Checkbox, Button, SocialLogin, AuthSwitchLink  ← compartilhados
```

## Passo 1 — Fundações (config)

1. **Tailwind v4**
   - Instalar `tailwindcss` + `@tailwindcss/vite` (devDeps de `apps/web`).
   - `apps/web/vite.config.ts`: adicionar plugin `tailwindcss()` ao array `plugins`.
   - `apps/web/src/index.css`: substituir o boilerplate por `@import "tailwindcss";` + um bloco
     `@theme` com os tokens de marca (cores/fontes). Definir o `body`/`#root` para fundo escuro de
     tela cheia.
   - Tokens propostos (ajustáveis): `--color-bg` (quase preto ~`#0b0d0c`), `--color-surface`
     (card ~`#2b2b2b`), `--color-input` (~`#8b8b8b`), `--color-primary` (verde ~`#9bf576`),
     `--color-primary-hover`, `--color-accent` (verde link), texto `--color-fg` / `--color-muted`.
   - Fundo decorativo (corrente esmaecida do mockup): opcional — usar `favicon.svg` repetido com
     baixa opacidade. Marcado como polish, não bloqueante.

2. **Vitest + Testing Library**
   - Instalar `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`,
     `@testing-library/user-event` (devDeps).
   - `apps/web/vite.config.ts`: adicionar bloco `test: { globals: true, environment: 'jsdom',
     setupFiles: './src/test/setup.ts', css: true }`.
   - Criar `apps/web/src/test/setup.ts` com `import '@testing-library/jest-dom'`.
   - `apps/web/tsconfig.app.json`: incluir `"vitest/globals"` em `types`.
   - `apps/web/package.json`: scripts `"test": "vitest run"`, `"test:watch": "vitest"`.
   - Root `package.json`: adicionar `web:test` delegando via `pnpm --filter web test` (espelha o
     padrão dos demais scripts `web:*`).

3. **Roteamento**
   - Instalar `react-router-dom` (dep de `apps/web`).
   - `apps/web/src/main.tsx`: envolver em `<BrowserRouter>` com `<Routes>`: `/` → redirect p/
     `/login`, `/login` → `LoginPage`, `/cadastro` → placeholder simples (ex.: um `<div>` "Em breve"
     ou um `SignupPage` stub que só renderiza o `AuthTemplate` sem form). App.tsx/App.css do
     boilerplate são removidos.

## Passo 2 — Componentes (Atomic Design)

Estrutura: `apps/web/src/components/{atoms,molecules,organisms,templates}/<Nome>/<Nome>.tsx` +
`<Nome>.test.tsx` co-locado. Cada componente tipado com `interface Props` e estilizado com classes
Tailwind usando os tokens do tema.

**Atoms**
- `Button` — variante `primary` (verde, texto escuro, full-width), aceita `children`, `type`,
  `onClick` e `icon` opcional (a seta `→`). Estados hover/focus-visible.
- `Input` — controlado (`value`/`onChange`), `type` (`text`/`password`), `id`, `placeholder`.
- `Label` — `htmlFor` + `children`.
- `Checkbox` — controlado (`checked`/`onChange`), `id`, `label`.
- `TextLink` — link de texto; usa `Link` do react-router (prop `to`) ou `<a>` (prop `href`);
  variantes `muted` (sublinhado, ex. "Esqueci a senha") e `accent` (verde, ex. "Crie seu cadastro!").
  Suporta `icon` opcional à direita (clipboard do mockup).
- `Divider` — linha horizontal com `label` centralizado opcional ("ou entre com outras contas").

**Molecules**
- `FormHeader` — `title` + `subtitle` (ex.: "Login" / "Boas-vindas! Faça seu login.").
  Reutilizável pelo cadastro com textos diferentes.
- `FormField` — `Label` + `Input` com `id` encadeado + `error` opcional. Props repassadas ao Input.
- `SocialButton` — `<button>` com ícone (`img` de `/github.png` ou `/gmail.png`) acima do `label`.
- `SocialLogin` — `Divider` "ou entre com outras contas" + linha de `SocialButton`s
  (Github, Gmail). Aceita `onProviderClick(provider)` (stub).
- `AuthSwitchLink` — texto + `TextLink` accent (ex.: "Ainda não tem conta?" + "Crie seu cadastro!").
  Trocável no cadastro ("Já tem conta? Faça login").

**Organisms**
- `LoginForm` — compõe `FormHeader`, dois `FormField` (Email ou usuário, Senha), linha
  `Checkbox` "Lembrar-me" + `TextLink` "Esqueci a senha", `Button` "Login →", `SocialLogin`,
  `AuthSwitchLink` (→ `/cadastro`). Estado controlado via `useState` (email, senha, lembrar).
  Prop `onSubmit(values)`; handler default faz `e.preventDefault()` + `console.log`.

**Templates**
- `AuthTemplate` — fundo escuro de tela cheia, card centralizado e arredondado com duas colunas:
  coluna esquerda = banner (`<img>` arredondado, props `bannerSrc`/`bannerAlt`), coluna direita =
  `children` (o formulário). Responsivo: em telas estreitas o banner some/encolhe e o form ocupa a
  largura. **Compartilhado por login e cadastro** (só muda `bannerSrc` e os `children`).

**Pages**
- `LoginPage` — renderiza `AuthTemplate` com `bannerSrc="/banner-login.png"` e `<LoginForm />`.

## Arquivos principais a criar/alterar

| Arquivo | Ação |
|---|---|
| `apps/web/package.json` | + deps (tailwind, vitest, RTL, react-router) e scripts de teste |
| `apps/web/vite.config.ts` | + plugin Tailwind, + bloco `test` |
| `apps/web/tsconfig.app.json` | + `vitest/globals` em `types` |
| `apps/web/src/index.css` | Tailwind import + `@theme` + reset de fundo |
| `apps/web/src/main.tsx` | BrowserRouter + rotas |
| `apps/web/src/test/setup.ts` | setup jest-dom (novo) |
| `apps/web/src/components/**` | atoms/molecules/organisms/templates (novos, c/ testes) |
| `apps/web/src/pages/LoginPage/**` | página + teste (novo) |
| `apps/web/src/App.tsx`, `App.css`, `assets/` boilerplate | remover boilerplate Vite não usado |
| `package.json` (root) | + script `web:test` |

## Verificação

1. `pnpm install` (raiz) para baixar as novas dependências.
2. `pnpm web:dev` e abrir `/login` — conferir visualmente contra o mockup: card escuro, banner à
   esquerda, heading "Login", campos, checkbox "Lembrar-me" + "Esqueci a senha", botão verde
   "Login →", divisor, botões Github/Gmail, link "Crie seu cadastro!".
3. Interações: digitar nos inputs (controlados), marcar/desmarcar o checkbox, clicar "Login"
   (preventDefault + log no console), clicar "Crie seu cadastro!" → navega para `/cadastro`.
4. `pnpm web:test` (ou `web:test`) — todos os testes co-locados passam.
5. `pnpm web:build` — TypeScript + build de produção sem erros.
6. `pnpm web:lint` — sem erros de lint.

## Fora de escopo (agora)

- Implementação real do `SignupForm`/`SignupPage` (só o placeholder de rota e o design preparado).
- Integração com API de autenticação / OAuth real do Github/Gmail.
- Fonte exata do mockup (usar sans limpo do tema; ajuste fino depois, se desejado).
