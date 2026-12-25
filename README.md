# Posts Manager

Create, edit and delete posts over a REST API, in a single React component.

## Run it

```bash
git clone https://github.com/hamzayar13/React-Posts-Manager.git
cd React-Posts-Manager
npm install
npm run dev
```

Vite prints the local address, usually http://localhost:5173. `npm run build` makes a production build and `npm run lint` checks the code.

## How it works

- Posts come from [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free test API.
- JSONPlaceholder accepts new posts, edits and deletes but does not store them, so everything resets when you reload.
- It also gives every new post the same id. The app assigns its own ids, so you can add several posts and edit each one.
- Failed requests show a message on the page.
