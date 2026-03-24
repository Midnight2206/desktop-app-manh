# Setup and Development Guide

## 🚀 Project Initialized!

Your Desktop App UI project has been created with a modern fullstack architecture.

## Current Status

✅ **Completed:**

- Frontend scaffolding with Vite + React + TypeScript
- Tailwind CSS configuration
- Redux Toolkit setup with hooks
- Project folder structure
- Backend Clean Architecture structure
- Documentation

⏳ **Next Steps:**

1. Start the frontend development server
2. Create components for your app
3. Setup the ASP.NET Core backend
4. Connect frontend to backend API

## Quick Start

### Frontend Development

```bash
# Install dependencies (if not already done)
cd frontend
npm install

# Start development server
npm run dev

# The app will run at http://localhost:5173
```

### Testing Frontend Build

```bash
cd frontend
npm run build
npm run preview
```

### Linting

```bash
cd frontend
npm run lint
```

## Frontend Architecture

### Features Structure

Each feature can have:

- Components
- Hooks
- Types/Interfaces
- Slice (Redux state)
- Services/APIs

Example:

```
src/features/users/
├── components/
├── hooks/
├── types.ts
├── userSlice.ts
└── apiService.ts
```

### Creating Redux Slices

1. Create a new slice in `src/store/`
2. Add it to the store in `src/store/store.ts`
3. Use `useAppDispatch` and `useAppSelector` hooks in components

Example:

```typescript
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;
```

## Backend Setup (When .NET SDK is installed)

Once you have .NET 8 SDK installed:

```bash
cd backend

# Create projects (if not done via CLI)
dotnet new webapi -n Api -o src/API
dotnet new classlib -n Application -o src/Application
dotnet new classlib -n Infrastructure -o src/Infrastructure
dotnet new classlib -n Domain -o src/Domain
```

See [backend/README.md](./backend/README.md) for detailed backend setup.

## Environment Variables

Create `.env` file in `frontend/`:

```env
VITE_API_URL=http://localhost:5000
```

Use in code:

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Component Examples

### Using Tailwind CSS

```tsx
export function Button() {
  return (
    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors">
      Click me
    </button>
  );
}
```

### Using Redux Hooks

```tsx
import { useAppDispatch, useAppSelector } from "../hooks/redux";

export function Counter() {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.counter.value);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => dispatch(increment())}>+</button>
    </div>
  );
}
```

### Using React Query (if needed)

```tsx
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function UserList() {
  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
      return res.data;
    },
  });

  if (isLoading) return <p>Loading...</p>;
  return <div>{/* render users */}</div>;
}
```

## Commands Reference

```bash
# Development
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint

# Windows Specific
npm install        # Install dependencies
npm ci             # Clean install (for CI/CD)
```

## Folder Structure Review

```
src/
├── components/         # Shared UI components
├── features/           # Feature-specific modules
│   ├── auth/
│   ├── dashboard/
│   └── settings/
├── hooks/              # Custom React & Redux hooks
├── pages/              # Page components
├── store/              # Redux store & slices
│   ├── store.ts
│   ├── slices/
│   └── thunks/
└── utils/              # Helper functions
```

## Common Issues & Solutions

**Module not found errors:**

- Run `npm install` to ensure all dependencies are installed
- Check import paths match your folder structure

**Tailwind not working:**

- Make sure `tailwind.config.js` has correct content paths
- Restart dev server after config changes

**Redux not working:**

- Check store is provided in `main.tsx`
- Verify slice is added to store's reducer object

## Resources

- [Vite Docs](https://vitejs.dev)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [React Query](https://tanstack.com/query)
- [TypeScript](https://www.typescriptlang.org)

## Support

For more details, see:

- [README.md](./README.md) - Project overview
- [backend/README.md](./backend/README.md) - Backend setup guide
