# Backend - ASP.NET Core Web API

## Setup Instructions

### Prerequisites

- .NET 8 SDK or later
- SQL Server or another supported database

### Create ASP.NET Core Project

```bash
# Create Web API project
dotnet new webapi -n Api -o src/API
dotnet new classlib -n Application -o src/Application
dotnet new classlib -n Infrastructure -o src/Infrastructure
dotnet new classlib -n Domain -o src/Domain
```

### Project Structure

```
src/
├── Domain/           # Core business entities and interfaces
│   ├── Entities/     # Domain models
│   ├── Interfaces/   # Repository contracts
│   └── Events/       # Domain events
├── Application/      # Business logic and use cases
│   ├── Services/     # Application services
│   ├── DTOs/         # Data transfer objects
│   ├── Interfaces/   # Service contracts
│   └── Validators/   # Business logic validators
├── Infrastructure/   # Data access and external services
│   ├── Data/         # DbContext and migrations
│   ├── Repositories/ # Repository implementations
│   └── Services/     # External service integrations
└── API/              # Web API controllers
    ├── Controllers/  # API endpoints
    ├── Middleware/   # Custom middleware
    └── Program.cs    # DI configuration
```

### Clean Architecture Principles

1. **Domain Layer**: No dependencies on other layers
2. **Application Layer**: Depends only on Domain layer
3. **Infrastructure Layer**: Implements interfaces from Domain & Application
4. **API Layer**: Orchestrates Application layer

### Setup Database

```bash
# Install Entity Framework Core tools
dotnet tool install --global dotnet-ef

# Add migration
dotnet ef migrations add InitialCreate --project src/Infrastructure --startup-project src/API

# Update database
dotnet ef database update --project src/Infrastructure --startup-project src/API
```

### Run Development Server

```bash
dotnet run --project src/API
```

The API will start at `https://localhost:5001`

### Run Tests

```bash
dotnet test
```

## API Endpoints

Will be documented as endpoints are created.

## Dependencies

- Entity Framework Core
- Automapper
- FluentValidation
- MediatR (optional for CQRS)

## Resources

- [ASP.NET Core Documentation](https://learn.microsoft.com/aspnet/core)
- [Entity Framework Core](https://learn.microsoft.com/ef/core)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
