# Desktop App UI - Fullstack Project

## Project Structure

```
desktop-app-ui/
├── frontend/              # React + TypeScript + Tailwind + shadcn/ui
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── features/      # Feature-specific logic & components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store setup
│   │   └── utils/         # Utility functions
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
└── backend/               # ASP.NET Core Web API
    ├── src/
    │   ├── Domain/        # Business logic & entities
    │   ├── Application/   # Use cases & business rules
    │   ├── Infrastructure/# Data access & external services
    │   └── API/           # Controllers & API endpoints
    └── tests/             # Unit and integration tests
```

## Tech Stack

### Frontend

- **React 18** + TypeScript
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - High-quality UI components
- **Redux Toolkit** + **Redux Query** - State management
- **TanStack React Query** - Server state management
- **Axios** - HTTP client

### Backend

- **ASP.NET Core 8+** - Web framework
- **Entity Framework Core** - ORM
- **Clean Architecture** pattern

## Getting Started

### Prerequisites

#### Frontend

- Node.js 18+
- npm or yarn

#### Backend

- .NET 8 SDK or later
- Visual Studio or VS Code with C# extension

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint
```

### Backend Setup (When .NET SDK is installed)

```bash
cd backend

# Restore dependencies
dotnet restore

# Run migrations (if using EF Core)
dotnet ef migrations add InitialCreate
dotnet ef database update

# Start API server
dotnet run

# Run tests
dotnet test
```

## Available Scripts

### Root Level

```bash
npm run dev      # Start frontend dev server
npm run build    # Build frontend for production
npm run lint     # Run linting
npm run preview  # Preview production build
```

## Development Workflow

1. **Frontend Development**: Modify components in `frontend/src/`
2. **State Management**: Add Redux slices in `frontend/src/store/`
3. **API Integration**: Use React Query for server state management
4. **Backend Development**: Add API endpoints in `backend/src/API/`

## Next Steps

- [ ] Setup .NET SDK and create ASP.NET Core Web API project
- [ ] Create API controllers and database models
- [ ] Integrate API endpoints with React Query
- [ ] Setup shadcn/ui components
- [ ] Create Redux slices for state management
- [ ] Build WebView2 desktop bridge (if needed)

## Environment Variables

Create a `.env` file in the `frontend/` directory:

```env
VITE_API_URL=http://localhost:5000
```

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [ASP.NET Core](https://learn.microsoft.com/aspnet/core)
- [Entity Framework Core](https://learn.microsoft.com/ef/core)

## License

MIT
