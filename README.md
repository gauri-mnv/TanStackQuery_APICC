# Vite Project - Dashboard Application

A modern React dashboard application built with Vite, TypeScript, and TanStack Query. This project features a tabbed interface for managing Products, Projects, and Todos with a clean, custom-styled UI.

## 🚀 Features

- **Tab Navigation**: Switch between Products, Projects, and Todos views
- **Products Management**: Browse products with infinite scroll pagination
- **Projects Management**: View projects with pagination controls
- **Todos Management**: Create, update, and delete todos with form validation
- **Modern UI**: Custom CSS styling with SVG icons (no Material-UI)
- **Type Safety**: Full TypeScript support
- **Data Fetching**: TanStack Query for efficient data management
- **Form Handling**: React Hook Form for todo creation

## 📸 Screenshots

### Products Tab
![Products](https://i.ibb.co/Jw9g4YSH/products.png)

### Projects Tab
![Projects](https://i.ibb.co/wNs2g9Rz/project.png)

### Todos Tab
![Todos](https://i.ibb.co/HpnsQcMQ/todos.png)

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API server running on `http://localhost:8000`

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vite-project
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Running the Application

### Development Server

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port Vite assigns).

### Build for Production

Create a production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build:
```bash
npm run preview
```

### Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## 📁 Project Structure

```
vite-project/
├── src/
│   ├── components/          # React components
│   │   ├── Product.tsx      # Products component with infinite scroll
│   │   ├── Product.css     # Products styling
│   │   ├── Projects.tsx    # Projects component with pagination
│   │   ├── Projects.css    # Projects styling
│   │   ├── Todo.tsx        # Todos component with CRUD operations
│   │   └── Todo.css        # Todos styling
│   ├── services/           # API and data services
│   │   ├── api.ts          # Axios API client and endpoints
│   │   ├── queries.ts      # TanStack Query hooks
│   │   └── mutations.ts    # TanStack Query mutations
│   ├── types/              # TypeScript type definitions
│   │   ├── product.ts      # Product interface
│   │   ├── projects.ts     # Project interface
│   │   └── todos.ts        # Todo interface
│   ├── App.tsx             # Main app component with tab navigation
│   ├── App.css             # App-level styles
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies
```

## 🎨 Features Overview

### Products Tab
- Infinite scroll pagination
- Product selection and details view
- Loading and error states
- Responsive grid layout

### Projects Tab
- Paginated project list
- Previous/Next navigation
- Loading indicators
- Card-based layout

### Todos Tab
- Create new todos with form validation
- Mark todos as done
- Delete todos
- Real-time updates with React Query
- Grid layout for todo cards

## 🔧 Technologies Used

- **React 19.2.0** - UI library
- **TypeScript 5.9.3** - Type safety
- **Vite 7.2.4** - Build tool and dev server
- **TanStack Query 5.90.16** - Data fetching and caching
- **React Hook Form 7.70.0** - Form management
- **Axios 1.13.2** - HTTP client
- **CSS3** - Custom styling (no UI framework)

## 📡 API Endpoints

The application expects a backend API running on `http://localhost:8000` with the following endpoints:

### Todos
- `GET /todos` - Get all todo IDs
- `GET /todos/:id` - Get todo by ID
- `POST /todos` - Create new todo
- `PUT /todos/:id` - Update todo
- `DELETE /todos/:id` - Delete todo

### Projects
- `GET /projects?_page={page}&_limit=3` - Get paginated projects

### Products
- `GET /products?_page={page}&_limit=4` - Get paginated products
- `GET /products/:id` - Get product by ID

## 🎯 Key Features Implementation

### Tab Navigation
The app uses a custom tab navigation system in `App.tsx` that allows switching between different views without page reloads.

### Infinite Scroll (Products)
Products use TanStack Query's `useInfiniteQuery` for efficient infinite scrolling with automatic pagination.

### Form Validation (Todos)
React Hook Form provides form validation and error handling for todo creation.

### State Management
TanStack Query handles all server state, caching, and synchronization automatically.

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically use the next available port.

### API Connection Issues
Ensure your backend API server is running on `http://localhost:8000` before starting the dev server.

### Native Binding Errors
If you encounter SWC native binding errors, the project uses `@vitejs/plugin-react` which doesn't require native bindings.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and not licensed for public use.

## 👤 Author

Created as part of a Vite + React + TypeScript project.

---

**Note**: Make sure your backend API server is running before starting the development server.


TanStack Query
✅ useQuery — Used in useTodosIds(), useProjects(), useProduct()
✅ useMutation — Used in useCreateTodo(), useUpdateTodo(), useDeleteTodo()
✅ Caching — placeholderData, queryClient.getQueryData(), cache optimization in useProduct()
✅ Loading/error states — isLoading, isError, isPending, isFetching with UI states
✅ Refetching — invalidateQueries() in mutation onSettled callbacks
✅ useInfiniteQuery — Used in useProducts() for infinite scroll
✅ useQueries — Used in useTodos() for parallel queries
API concepts and coordination
✅ REST basics — GET, POST, PUT, DELETE implemented
✅ HTTP methods — All four methods used (GET, POST, PUT, DELETE)
⚠️ Status codes — Axios handles them, but not explicitly checked/displayed
✅ Error handling — isError, error states in UI, error handling in mutations
✅ FE–BE model alignment — TypeScript interfaces (Product, Project, Todo) match API responses
