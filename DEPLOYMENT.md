# Deployment Guide

This guide will help you deploy your Todo app to Vercel and migrate from local Supabase to Supabase Cloud.

## 📋 Prerequisites

- GitHub/GitLab/Bitbucket account
- Vercel account ([vercel.com](https://vercel.com))
- Supabase account ([supabase.com](https://supabase.com))

## 🚀 Step 1: Set up Supabase Cloud

### 1.1 Create a New Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Choose your organization
4. Fill in project details:
   - **Name**: `todo-app` (or your preferred name)
   - **Database Password**: Choose a strong password
   - **Region**: Select the closest region to your users
5. Click "Create new project"
6. Wait for the project to be ready (2-3 minutes)

### 1.2 Set up the Database Schema

1. In your Supabase dashboard, go to the **SQL Editor**
2. Copy and paste the contents of `supabase-migration.sql`:

```sql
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

-- Create policy to allow all operations on todos
CREATE POLICY "Allow all operations on todos" ON todos
    FOR ALL USING (true);

-- Create a function to automatically update the updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_todos_updated_at 
    BEFORE UPDATE ON todos 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
```

3. Click "Run" to execute the SQL
4. Verify the `todos` table was created in the **Table Editor**

### 1.3 Get Your Supabase Credentials

1. Go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (e.g., `https://your-project-id.supabase.co`)
   - **Project API Keys** → **anon public** key

## 📦 Step 2: Prepare Your Code for Deployment

### 2.1 Initialize Git Repository

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial commit - Todo app ready for deployment"
```

### 2.2 Push to GitHub

1. Create a new repository on GitHub
2. Add the remote and push:

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 🌐 Step 3: Deploy to Vercel

### 3.1 Connect Your Repository

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect it's a Vite React app

### 3.2 Configure Environment Variables

Before deploying, add your Supabase credentials:

1. In the Vercel deployment screen, expand **Environment Variables**
2. Add the following variables:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | Your Supabase Project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon public key |

### 3.3 Deploy

1. Click "Deploy"
2. Wait for the build to complete (2-3 minutes)
3. Your app will be live at `https://your-app-name.vercel.app`

## ✅ Step 4: Test Your Deployment

1. Visit your Vercel URL
2. Try adding a few todos
3. Refresh the page to ensure data persists
4. Check your Supabase dashboard to see the data

## 🔧 Step 5: Optional Configurations

### Custom Domain

1. In Vercel project settings, go to **Domains**
2. Add your custom domain
3. Follow Vercel's DNS configuration instructions

### Environment Management

For different environments, you can set up:
- **Development**: Uses `.env.local` (local Supabase)
- **Preview**: Uses environment variables (cloud Supabase)
- **Production**: Uses environment variables (cloud Supabase)

## 🐛 Troubleshooting

### Common Issues

**1. "Failed to fetch" errors**
- Check your Supabase URL and API key
- Ensure RLS policies are set up correctly
- Verify your environment variables in Vercel

**2. Build failures**
- Check for TypeScript errors
- Ensure all dependencies are in `package.json`
- Review build logs in Vercel dashboard

**3. Database connection issues**
- Verify your Supabase project is active
- Check if the `todos` table exists
- Ensure RLS policies allow operations

### Getting Help

- **Vercel**: Check the [Vercel documentation](https://vercel.com/docs)
- **Supabase**: Visit [Supabase documentation](https://supabase.com/docs)
- **Issues**: Check the GitHub repository issues

## 🎉 Success!

Your Todo app is now live and connected to Supabase Cloud! You can:
- Share the URL with others
- Add todos from anywhere
- Scale automatically with Vercel and Supabase

### Next Steps

Consider adding:
- User authentication
- Real-time subscriptions
- Mobile responsive improvements
- PWA capabilities
- Custom domain
