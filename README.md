## Env Requirements

- node v20.9
- react v18

## 🚀 Develop

Start development:

```bash
npm install # Install dependencies
npm run dev # Run frontend on local devleopment
```

To build the frontend:

```bash
npm run build # Build for production
```

Env locations are based on the vite mode:

- mode === 'production': will look .env in parent root `./../../`
- mode === 'development': will look .env in `./`

### Eslint v9:

```bash
npm run lint
```

If errors of eslint not showing on vscode need to fix the `settings.json`:

```json
// remove these options from vscode settings.json
"eslint.options": {
  "extensions" : ["js", "ts"]
}
```

## 🛠️ Technology Stack

- [Vite](https://vitejs.dev/): high-performance tooling for front-end web development
- [React](https://reactjs.org/): a component-based UI library
- [TypeScript](https://www.typescriptlang.org/): JavaScript extended with syntax for types

## 📚 Documentation

- [Vite developer docs](https://vitejs.dev/guide/)
- [React quick start guide](https://react.dev/learn)

## 💡 Tips and Tricks

- Run `npm run dev` to see the frontend update live as you make changes.
