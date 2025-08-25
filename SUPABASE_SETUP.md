# 🚀 Supabase Setup Guide for BookYolo

## 📋 Prerequisites
- Supabase account (free tier available)
- Node.js and npm installed

## 🔧 Step 1: Install Dependencies
```bash
npm install @supabase/supabase-js
```

## 🌍 Step 2: Environment Variables
Create a `.env` file in your project root with:

```bash
# Supabase Configuration
REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# API Configuration (for future backend integration)
REACT_APP_API_URL=http://localhost:8000

# Stripe Configuration (for future billing integration)
REACT_APP_STRIPE_PUBLIC_KEY=your_stripe_public_key_here
```

## 🗄️ Step 3: Database Setup
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase-schema.sql`
4. Run the SQL commands

## 🔐 Step 4: Authentication Setup
1. In Supabase dashboard, go to Authentication > Settings
2. Enable Email confirmations (optional but recommended)
3. Set your site URL (e.g., `http://localhost:3000`)

## 🚀 Step 5: Test the App
1. Start your development server: `npm start`
2. Try to access a protected route (e.g., `/`)
3. You should be redirected to `/login`
4. Create an account and test the authentication flow

## 📊 What Gets Stored in Supabase

### Users Table
- User ID (from Supabase Auth)
- Email address
- Plan (free/deep-analysis)
- Scan count and limits
- Timestamps

### Scans Table
- Scan ID
- User ID (links to users)
- Listing URL and ID
- Plan used
- Full scan results (JSONB)
- Metadata (JSONB)
- Timestamps

## 🔒 Security Features
- Row Level Security (RLS) enabled
- Users can only see their own data
- Automatic user profile creation on signup
- Secure authentication via Supabase Auth

## 🐛 Troubleshooting

### Common Issues:
1. **Environment variables not loading**: Restart your dev server
2. **Database connection errors**: Check your Supabase URL and key
3. **RLS policy errors**: Ensure you've run the schema SQL
4. **Auth state not persisting**: Check browser console for errors

### Debug Commands:
```bash
# Check if Supabase client is working
console.log('Supabase URL:', process.env.REACT_APP_SUPABASE_URL);

# Check authentication state
console.log('Auth state:', authState);
```

## 🔄 Next Steps
- Integrate with real backend API
- Add Stripe billing
- Implement email notifications
- Add analytics dashboard
