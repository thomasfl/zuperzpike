# Supabase Todo App

A modern todo application built with React, TypeScript, and Supabase.

## Features

- ✅ Add, edit, and delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Real-time data persistence with Supabase
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ TypeScript for type safety
- ✅ Local development with Supabase

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Local Supabase instance running on port 54321

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Supabase Database

Make sure your local Supabase instance is running, then execute the database migration:

```sql
-- Run this in your Supabase SQL editor or psql
-- The migration file is provided as supabase-migration.sql

-- Create todos table
CREATE TABLE IF NOT EXISTS todos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    text TEXT NOT NULL,
    completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create an index on created_at for ordering
CREATE INDEX IF NOT EXISTS todos_created_at_idx ON todos(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations
CREATE POLICY "Allow all operations on todos" ON todos
    FOR ALL USING (true);

-- Create function and trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_todos_updated_at 
    BEFORE UPDATE ON todos 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
```

### 3. Configure Supabase Connection

The app is pre-configured to connect to a local Supabase instance at:
- URL: `http://localhost:54321`
- Anon Key: Default local development key

If your Supabase instance is running on a different port or you need to use different credentials, update the configuration in `src/lib/supabase.ts`.

### 4. Start the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Usage

1. **Add a Todo**: Type in the input field and click "Add" or press Enter
2. **Mark Complete**: Click the circle icon next to a todo to toggle completion
3. **Edit Todo**: Click the edit icon to modify todo text
4. **Delete Todo**: Click the trash icon to remove a todo
5. **Refresh**: Click the refresh icon to reload todos from the database

## Project Structure

```
src/
├── components/          # React components
│   ├── AddTodo.tsx     # Add new todo form
│   ├── TodoItem.tsx    # Individual todo item
│   └── TodoList.tsx    # List of todos
├── hooks/              # Custom React hooks
│   └── useTodos.ts     # Todo operations hook
├── lib/                # Utility libraries
│   └── supabase.ts     # Supabase client configuration
├── types/              # TypeScript type definitions
│   └── todo.ts         # Todo type interface
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Supabase** - Backend as a service
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Development

To build for production:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Deployment

Ready to deploy? Check out the [DEPLOYMENT.md](./DEPLOYMENT.md) guide for step-by-step instructions to deploy to Vercel and Supabase Cloud.

Quick deployment checklist:
- ✅ Set up Supabase Cloud project
- ✅ Run database migration
- ✅ Push code to GitHub
- ✅ Deploy to Vercel with environment variables
- ✅ Test your live app

## Troubleshooting

### Connection Issues

If you're having trouble connecting to Supabase:

1. Ensure your local Supabase instance is running
2. Check that it's accessible at `http://localhost:54321`
3. Verify the database migration has been applied
4. Check the browser console for any error messages

### Database Issues

If todos aren't persisting:

1. Verify the `todos` table exists in your database
2. Check that Row Level Security policies are properly configured
3. Ensure the database triggers are working for `updated_at`

## License

MIT License - feel free to use this project as a starting point for your own applications!
