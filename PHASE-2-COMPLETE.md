# Frontend Setup - Phase 2 Complete ✅

## What's Been Added

### 1. **React Router v6**

- ✅ Router configuration (`src/router/index.tsx`)
- ✅ Layout component with Sidebar + Header
- ✅ Pages: Home, Dashboard, 404 Not Found
- ✅ Automatic navigation between routes

### 2. **Component Structure**

- `src/components/Layout.tsx` - Main layout wrapper
- `src/components/Header.tsx` - Top navigation bar
- `src/components/Sidebar.tsx` - Side navigation menu
- `src/components/Counter.tsx` - Redux state management demo

### 3. **Pages**

- `src/pages/Home.tsx` - Welcome page with feature cards
- `src/pages/Dashboard.tsx` - Dashboard with stats and counter demo
- `src/pages/NotFound.tsx` - 404 error page

### 4. **State Management (Redux)**

- `src/store/slices/counterSlice.ts` - Counter reducer example
- Redux Toolkit fully integrated
- Custom hooks: `useAppDispatch` and `useAppSelector`

### 5. **API Client**

- `src/utils/apiClient.ts` - Axios wrapper with interceptors
- Automatic auth token handling
- Built-in error handling for 401 responses
- Ready for backend integration

### 6. **Custom Hooks**

- `src/hooks/useUsers.ts` - React Query example for fetching users
- Demonstrates server state management pattern

## Project Structure Now

```
frontend/src/
├── components/
│   ├── Layout.tsx          # Main layout
│   ├── Header.tsx          # Header bar
│   ├── Sidebar.tsx         # Side navigation
│   └── Counter.tsx         # Redux demo
├── pages/
│   ├── Home.tsx            # Home page
│   ├── Dashboard.tsx       # Dashboard with stats
│   └── NotFound.tsx        # 404 page
├── router/
│   └── index.tsx           # Route config
├── store/
│   ├── store.ts            # Redux store
│   └── slices/
│       └── counterSlice.ts # Counter reducer
├── hooks/
│   ├── redux.ts            # Redux hooks
│   └── useUsers.ts         # React Query example
├── utils/
│   └── apiClient.ts        # API client
├── App.tsx                 # App root
└── main.tsx                # Entry point
```

## Running the App

```bash
# Already running at http://localhost:5173/

# Available routes:
- / (Home page)
- /dashboard (Dashboard with counter)
- /* (404 page)
```

## Next Steps

Choose what you want to implement next:

### Option 1: Create More Components

```bash
# Create reusable components in src/components/
# Examples:
- Button.tsx
- Card.tsx
- Modal.tsx
- Form.tsx
- Table.tsx
```

### Option 2: Setup Authentication

```bash
# Create auth flow:
- src/pages/Login.tsx
- src/pages/Register.tsx
- src/features/auth/
- Protected routes
- Auth context/Redux slice
```

### Option 3: Setup Backend Integration

```bash
# When you're ready with ASP.NET Core:
1. Start backend API server
2. Add endpoints to useUsers.ts
3. Create CRUD operations with apiClient
4. Integrate data fetching into pages
```

### Option 4: Add More Features

```bash
# Examples:
- User management page
- Settings page
- Analytics/Charts (add Chart.js or Recharts)
- Dark mode toggle
- Theme customization
```

### Option 5: Setup Backend (ASP.NET Core)

```bash
cd backend
# Follow backend/README.md for setup instructions
```

## Code Examples

### Using Redux in a Component

```tsx
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { increment, decrement } from "../store/slices/counterSlice";

export function MyComponent() {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.counter.value);

  return <button onClick={() => dispatch(increment())}>Count: {count}</button>;
}
```

### Using API Client

```tsx
import { apiClient } from "../utils/apiClient";

interface User {
  id: number;
  name: string;
  email: string;
}

// GET request
const getUsers = async () => {
  const response = await apiClient.get<User[]>("/api/users");
  return response.data;
};

// POST request
const createUser = async (userData: User) => {
  const response = await apiClient.post<User>("/api/users", userData);
  return response.data;
};
```

### Using React Query

```tsx
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../utils/apiClient";

export function UsersList() {
  const {
    data: users,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await apiClient.get<User[]>("/api/users");
      return res.data;
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {users?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### Adding a New Route

```tsx
// In src/router/index.tsx
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      // ... existing routes
      {
        path: "users",
        element: <Users />,
      },
    ],
  },
]);
```

## Troubleshooting

**App won't start?**

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Routing not working?**

- Make sure all components are exported correctly
- Check that routes path matches the Link component 'to' props
- Verify Layout component has `<Outlet />`

**Redux not updating?**

- Ensure slice is added to store.ts
- Check that you're using useAppDispatch and useAppSelector
- Make sure to dispatch actions, not call reducer functions directly

**API requests failing?**

- Check that VITE_API_URL is set in .env file
- Verify backend API is running
- Check browser console for error messages

## Environment Variables

Create `.env` file in `frontend/`:

```env
VITE_API_URL=http://localhost:5000
```

Access in code:

```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

## Resources

- [React Router Documentation](https://reactrouter.com)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [React Query/TanStack Query](https://tanstack.com/query)
- [Axios Documentation](https://axios-http.com)
- [TypeScript](https://www.typescriptlang.org)

## What to Do Next?

Let me know which option you want to pursue:

1. More reusable components
2. Authentication system
3. Backend integration (ASP.NET Core)
4. New feature pages
5. Something else?

Happy coding! 🚀
