# GraphQL Modular Server with JWT Auth

## Features
- Modular architecture (modules per domain)
- User module with in-memory store
- Authentication (login) with JWT
- Example seed user (email: alice@example.com, password: password123)

## Quick start

1. Install
```bash
npm install
```

2. Set environment variables (create .env or export):
```
PORT=4000
JWT_SECRET=your_secret_here
```

3. Run
```bash
npm run dev
```

4. Test login mutation in GraphQL playground:
```graphql
mutation {
  login(email: "alice@example.com", password: "password123") {
    token
    user {
      id
      name
      email
    }
  }
}
```

Use the returned token in `Authorization` header for `me` query:
`Authorization: Bearer <token>`

