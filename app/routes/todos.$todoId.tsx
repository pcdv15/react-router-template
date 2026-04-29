import { Link, useParams } from "react-router";

export default function TodoDetailRoute() {
  const { todoId } = useParams();

  return (
    <section className="space-y-4 rounded border border-gray-200 p-4">
      <header className="space-y-2">
        <p className="text-sm text-gray-600">Nested route: /todos/:todoId</p>
        <h2 className="text-2xl font-semibold">Todo Detail</h2>
        <p className="text-base text-gray-700">
          This page reads the <code>todoId</code> parameter from the URL.
        </p>
      </header>

      <div className="space-y-2">
        <h3 className="text-lg font-medium">Current Todo ID</h3>
        <p className="text-base">{todoId ?? "Missing todo ID"}</p>
      </div>

      <Link className="text-blue-600 underline" to="/todos">
        Back to todos
      </Link>
    </section>
  );
}
