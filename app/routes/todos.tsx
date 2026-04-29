import { Link, Outlet } from "react-router";

const demoTodos = [
  { id: "1", title: "Learn route config" },
  { id: "2", title: "Read URL params" },
  { id: "3", title: "Navigate with links" },
];

export default function TodosRoute() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-6 px-6 py-12">
      <header className="space-y-2">
        <p className="text-sm text-gray-600">Route: /todos</p>
        <h1 className="text-3xl font-semibold">Todos</h1>
        <p className="text-base text-gray-700">
          This page lists a few placeholder todos so we can practice
          navigation and nested routes.
        </p>
      </header>

      <ul className="space-y-3">
        {demoTodos.map((todo) => (
          <li key={todo.id}>
            <Link className="text-blue-600 underline" to={todo.id}>
              {todo.title}
            </Link>
          </li>
        ))}
      </ul>

      <Outlet />
    </main>
  );
}
