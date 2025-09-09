import { AddTodo } from './components/AddTodo'
import { TodoList } from './components/TodoList'
import { useTodos } from './hooks/useTodos'
import { RefreshCw, Database } from 'lucide-react'

function App() {
  const { todos, loading, error, addTodo, toggleTodo, deleteTodo, updateTodo, refetch } = useTodos()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-2 text-gray-600">
          <RefreshCw className="animate-spin" size={20} />
          Loading todos...
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Database className="text-blue-600" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Todo App</h1>
                <p className="text-gray-600 text-sm">Powered by Supabase</p>
              </div>
            </div>
            <button
              onClick={refetch}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
              title="Refresh todos"
            >
              <RefreshCw size={20} />
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 text-red-700">
                <span className="font-medium">Error:</span>
                <span>{error}</span>
              </div>
            </div>
          )}

          <AddTodo onAdd={addTodo} />
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Make sure your local Supabase instance is running on port 54321</p>
          <p className="mt-1">Run the migration script to set up the database schema</p>
        </div>
      </div>
    </div>
  )
}

export default App
