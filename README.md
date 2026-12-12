# User Directory

A small app that lists users from [JSONPlaceholder](https://jsonplaceholder.typicode.com):
search, favorites, sorting by name or city, and post titles under each user.
Users and posts are cached in `localStorage`.

**Live site:** https://YOUR-USERNAME.github.io/YOUR-REPO/

## Run it

```bash
npm install
npm start      # serves the project on http://localhost:3000
npm run lint   # ESLint
npm run format # Prettier
npm test       # node:test
```

## Project structure

| File            | Job                                  |
| --------------- | ------------------------------------ |
| `js/api.js`     | fetch users                          |
| `js/posts.js`   | fetch the posts of one user          |
| `js/storage.js` | localStorage helpers and cache       |
| `js/filter.js`  | search, favorites filter and sorting |
| `js/ui.js`      | build and update the DOM             |
| `js/main.js`    | state and events (entry file)        |
| `tests/`        | tests for `filter.js`                |

## The project through the SDLC

1. **Planning:** goal is a directory of users that is fast to use and works after a reload.
2. **Requirements:** three user stories with acceptance criteria, kept as GitHub Issues
   (see `docs/issues/`): search, favorites, sorting.
3. **Design:** one module per job (api, posts, storage, filter, ui, main). Only `main.js` imports the
   others, and `ui.js` never calls `fetch` or `localStorage`.
4. **Implementation:** small commits with `feat:`, `fix:`, `docs:` messages. Sorting was built on
   the branch `feat/sorting` and merged with a pull request.
5. **Testing:** the filter logic is a pure function in `js/filter.js`, covered by 4 `node:test`
   tests. ESLint and Prettier keep the code consistent.
6. **Deployment:** GitHub Actions runs lint and tests on every push; GitHub Pages serves the site.
7. **Maintenance:** bugs and new ideas become new Issues, then branches and pull requests.

## Reflection: which SDLC phase was the hardest for you, and why?

TODO: write your own answer here.
