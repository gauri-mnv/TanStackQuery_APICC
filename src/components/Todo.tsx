import type { SubmitHandler } from "react-hook-form";
import {
  useCreateTodo,
  useDeleteTodo,
  useUpdateTodo,
} from "../services/mutations";
import { useTodos, useTodosIds } from "../services/queries";
import { useForm } from "react-hook-form";
import type { Todo } from "../types/todos";
import "./Todo.css";

export default function Todos() {
  const todosIdsQuery = useTodosIds();
  const todosQueries = useTodos(todosIdsQuery.data);

  const createTodoMutation = useCreateTodo();
  const updateTodoMutation = useUpdateTodo();
  const deleteTodoMutation = useDeleteTodo();

  const { register, handleSubmit, reset } = useForm<Todo>();

  const handleCreateTodoSubmit: SubmitHandler<Todo> = (data) => {
    createTodoMutation.mutate(data);
    reset();
  };

  const handleMarkAsDoneSubmit = (data: Todo | undefined) => {
    if (data) {
      updateTodoMutation.mutate({ ...data, checked: true });
    }
  };

  const handleDeleteTodo = async (id: number) => {
    await deleteTodoMutation.mutateAsync(id);
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <svg
          className="todo-icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 11L12 14L22 4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h2 className="todo-title">Todos</h2>
      </div>

      <form className="todo-form" onSubmit={handleSubmit(handleCreateTodoSubmit)}>
        <div className="form-header">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 5V19M5 12H19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h3>Create New Todo</h3>
        </div>
        <div className="form-inputs">
          <div className="input-group">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              placeholder="Enter todo title"
              {...register("title", { required: true })}
            />
          </div>
          <div className="input-group">
            <label htmlFor="description">Description</label>
            <input
              id="description"
              placeholder="Enter todo description"
              {...register("description", { required: true })}
            />
          </div>
        </div>
        <button
          type="submit"
          className="create-button"
          disabled={createTodoMutation.isPending}
        >
          {createTodoMutation.isPending ? (
            <>
              <div className="button-spinner"></div>
              Creating...
            </>
          ) : (
            <>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 5V19M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Create Todo
            </>
          )}
        </button>
      </form>

      {todosIdsQuery.isLoading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading todos...</p>
        </div>
      )}

      {todosIdsQuery.isError && (
        <div className="error-state">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path
              d="M12 8V12M12 16H12.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <p>Error loading todos. Please try again.</p>
        </div>
      )}

      {todosQueries.length > 0 && (
        <div className="todos-list">
          <h3 className="list-header">Your Todos</h3>
          <div className="todos-grid">
            {todosQueries.map(({ data, isLoading }: { data: Todo | undefined; isLoading: boolean }) => {
              if (isLoading) {
                return (
                  <div key="loading" className="todo-card loading">
                    <div className="spinner"></div>
                  </div>
                );
              }
              if (!data) return null;

              return (
                <div
                  key={data.id}
                  className={`todo-card ${data.checked ? "completed" : ""}`}
                >
                  <div className="todo-card-header">
                    <div className="todo-id">#{data.id}</div>
                    {data.checked && (
                      <div className="completed-badge">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M20 6L9 17L4 12"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Done
                      </div>
                    )}
                  </div>
                  <div className="todo-content">
                    <h4 className="todo-item-title">{data.title}</h4>
                    <p className="todo-item-description">{data.description}</p>
                  </div>
                  <div className="todo-actions">
                    <button
                      className="action-button done-button"
                      onClick={() => handleMarkAsDoneSubmit(data)}
                      disabled={data.checked}
                    >
                      {data.checked ? (
                        <>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M20 6L9 17L4 12"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          Done
                        </>
                      ) : (
                        <>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M20 6L9 17L4 12"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          Mark as Done
                        </>
                      )}
                    </button>
                    {data.id && (
                      <button
                        className="action-button delete-button"
                        onClick={() => handleDeleteTodo(data.id!)}
                        disabled={deleteTodoMutation.isPending}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {todosQueries.length === 0 && !todosIdsQuery.isLoading && (
        <div className="empty-state">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 11L12 14L22 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <p>No todos yet. Create your first todo above!</p>
        </div>
      )}
    </div>
  );
}