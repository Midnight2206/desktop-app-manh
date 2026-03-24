# AGENTS.md

## 1. Project Overview

- Fullstack app:
  - Frontend: React + Tailwind + shadcn + Redux Toolkit
  - Backend: ASP.NET Core (Clean Architecture)
  - Desktop: WebView2 bridge

---

## 2. Tech Stack

Frontend:

- React 18 + TypeScript
- TailwindCSS + shadcn/ui
- Redux Toolkit + RTK Query

Backend:

- ASP.NET Core Web API
- Entity Framework Core

---

## 3. Commands

# frontend

npm run dev
npm run build
npm run lint

# backend

dotnet run
dotnet build
dotnet test

---

## 4. Architecture

Frontend:

- components/
- features/
- hooks/
- store/

Backend:

- Domain
- Application
- Infrastructure
- API

---

## 5. Coding Rules

### General

- Không magic number
- Function 1 nhiệm vụ
- Ưu tiên code dễ đọc

### React

- Không fetch API trong component
- Dùng RTK Query
- Component < 200 dòng

### Backend

- Không business logic trong controller
- Dùng DTO
- Async toàn bộ

---

## 6. API Contract

Response format:

{
"data": any,
"error": string | null
}

- JSON camelCase
- Không breaking change nếu chưa version

---

## 7. Testing

Frontend:

- React Testing Library

Backend:

- xUnit

---

## 8. Security

- Validate tất cả input
- Không trust client
- Không lưu token ở localStorage

---

## 9. Do & Don't

### Do

- Tách component nhỏ
- Reuse code
- Viết type rõ ràng

### Don't

- Không thêm dependency nếu chưa yêu cầu
- Không refactor toàn bộ repo
- Không hardcode config

---

## 10. AI Instructions (rất quan trọng)

- Luôn phân tích trước khi code
- Code theo từng bước nhỏ
- Không sửa nhiều file cùng lúc
- Nếu không chắc → hỏi lại
