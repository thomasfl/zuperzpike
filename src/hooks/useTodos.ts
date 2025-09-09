import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Todo } from '../types/todo'

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch todos from Supabase
  const fetchTodos = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('todos')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setTodos(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  // Add a new todo
  const addTodo = async (text: string) => {
    try {
      const { data, error } = await supabase
        .from('todos')
        .insert([{ text }])
        .select()
        .single()

      if (error) throw error
      setTodos(prev => [data, ...prev])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add todo')
    }
  }

  // Toggle todo completion
  const toggleTodo = async (id: string, completed: boolean) => {
    try {
      const { data, error } = await supabase
        .from('todos')
        .update({ completed })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      setTodos(prev => prev.map(todo => 
        todo.id === id ? data : todo
      ))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo')
    }
  }

  // Delete a todo
  const deleteTodo = async (id: string) => {
    try {
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id)

      if (error) throw error
      setTodos(prev => prev.filter(todo => todo.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete todo')
    }
  }

  // Update todo text
  const updateTodo = async (id: string, text: string) => {
    try {
      const { data, error } = await supabase
        .from('todos')
        .update({ text })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      setTodos(prev => prev.map(todo => 
        todo.id === id ? data : todo
      ))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo')
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  return {
    todos,
    loading,
    error,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    refetch: fetchTodos
  }
}
