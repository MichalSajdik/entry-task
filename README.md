> Quick Overview
> **The repository**
> A React scaffold built on Vite with TypeScript. There is no backend
> prepared — that's up to you.

**The app**<br/>
This is what you will build: open `prototype/index.html` in your browser — a
clickable preview with mocked data, handed over the same way our product team
hands work to us.

**Use of AI** <br/>
We advise you to use AI tools (Claude, Copilot, Cursor, …) — we do, daily.
But submit only code you own: in the interview you will extend this exact
project live.

**Scope & quality** <br/>
Build exactly what's listed — nothing more. No extra features, no
over-engineering. We grade quality, not quantity: show us the best code you
can write.

![Zentask](./src/assets/readme/banner.png)

## Backend

Build your own REST API. From scratch.

- **PHP is strongly advised** — it is our stack (Symfony welcome). If you
  really don't work with PHP, use your preferred technology.
- **Auth is cookie-based**: register, login, logout. No tokens in
  `localStorage`, CSRF protection is a bonus.
- **Todos belong to users**: full CRUD + complete/incomplete, and a user can
  only ever see or touch their own todos.
- **Each todo gets a Jira-like key** (e.g. `ZEN00001`): prefix and digit count
  are set in backend config. Keys are per user, sequential, unique and never
  reused. Generate them in application code: no DB auto-increment, sequences,
  triggers or stored procedures.
- **OpenAPI schema is a required deliverable**: document your API
  and tell us in the README where to find it.
- **Persistence is your choice** — pick something you can defend.
- **`docker compose up` must start your backend (and database)**. If we can't
  run it in 5 minutes, we can't review it.

## Frontend

Build it against your own API, matching the prototype in `prototype/index.html`.

1. Login and register pages
2. A todo list with all todos of the logged-in user
3. Each todo has a quick actions button revealing delete and complete
4. Clicking a todo opens the todo detail page
5. The detail shows the todo in full length, with edit, delete, and
   mark-as-completed actions
6. The task form tracks unsaved changes: Save/Create stays disabled until the
   form is valid and actually differs from the saved values — reverting your
   edits re-disables it. Discard restores the saved values.

#### Technical requirements

- **Stateful fetching**: loading, error, and success states are handled.
- **Error handling**: failed requests surface to the user.
- **Component system**: basic building blocks (Button, Checkbox, Card…).
- **A tested utility function**: at least one utility covered with Jest.

#### Tooling

- Design tokens (colors, typography) live in `src/theme/tokens.ts` — wire them into any styling solution you like
- For unit testing, [Jest](https://jestjs.io/) is already installed
- Use our prettier, eslint, and typescript config for static testing
  `npm run lint`, `npm run format:check`, `npm run typecheck`

## Before you submit

Make sure every box ticks — on a clean machine, not just yours:

- [ ] `docker compose up` starts your backend — PHP or Node — together with its database
- [ ] `npm install`, then `npm start` runs the frontend (on `http://localhost:5173`) against it
- [ ] All tests pass: `npm test`
- [ ] Lint, formatting and types are clean: `npm run lint && npm run format:check && npm run typecheck`
- [ ] Your README explains the setup and where the OpenAPI schema lives

Feel free to update the README with any notes, feedback or comments.

**That's it! Good luck!**

## Submission notes

### Run it

```bash
docker compose up        # PHP backend + PostgreSQL on http://localhost:8000 (migrations run on start)
npm install && npm start # frontend on http://localhost:5173, proxies /api to the backend
```

Backend tests (PHPUnit, run inside the container against a separate `zentask_test` database):

```bash
docker compose exec backend composer test
```

### API and OpenAPI schema

- Interactive docs (Swagger UI): http://localhost:8000/api/doc
- Raw schema: http://localhost:8000/api/doc.json
- Committed copy: [`backend/openapi.json`](./backend/openapi.json). Regenerate it with
  `docker compose exec -T backend php bin/console nelmio:apidoc:dump --format=json`.

### Decisions

- **Stack**: PHP 8.4, Symfony 7.4, Doctrine ORM, PostgreSQL 16, served by FrankenPHP. Relational data,
  per-user uniqueness and row locking are exactly what Postgres is good at.
- **Auth**: Symfony Security `json_login` with a server-side session in an `HttpOnly`, `SameSite=Lax`
  cookie. Nothing is stored in `localStorage`. State-changing endpoints only accept JSON, and the Vite
  proxy keeps the frontend and the API on one origin, so no CORS setup is needed. A CSRF token was
  not added.
- **Todo keys** (`ZEN00001`): prefix and digit count come from `TODO_KEY_PREFIX` / `TODO_KEY_DIGITS`
  (see `docker-compose.yml`). The key is generated in application code by `TodoKeyGenerator`: the
  counter is `users.last_todo_number`, incremented while the user row is locked
  (`SELECT … FOR UPDATE`), so concurrent creates cannot collide. Because the counter only grows, a
  key is never reused after a todo is deleted. Uniqueness per user is also enforced by a unique index.
- **Isolation**: every todo query is scoped to the signed-in user; someone else's todo is a `404`.
- **Frontend**: Chakra UI v3 (as recommended in the prototype hand-off notes) with the tokens from
  `src/theme/tokens.ts`. Requests go through `src/api/client.ts`; `useAsync` provides loading, error
  and success states, failed mutations show a toast.
- **`tsconfig.json`**: `moduleResolution` is `bundler` (and `module` is `esnext`) because Chakra UI v3
  and React Router 7 ship types through package `exports`, which the previous `node` setting cannot read.
- **APP_ENV**: the compose file runs the backend in `dev` mode so that the test suite can run in the
  same container. Change `APP_ENV` and `APP_SECRET` for a real deployment.

### Out of scope

Pagination, search, password reset, separate .env file,  CSRF tokens and a todo-delete confirmation are not built: the brief
did not ask for them.
