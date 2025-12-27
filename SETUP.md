# Setup Guide

This guide will help you set up the DevType project from scratch.

## Prerequisites

Before you begin, make sure you have:

1. **Node.js 18+** installed
   - Check with: `node --version`
   - Download from: https://nodejs.org/

2. **MongoDB Atlas Account** (or local MongoDB)
   - Sign up at: https://www.mongodb.com/cloud/atlas
   - Create a free cluster

3. **Google Cloud Console Account** (for OAuth)
   - Go to: https://console.cloud.google.com/
   - Create a new project or use existing

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up MongoDB

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier is fine)
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password
6. Add this to your `.env.local` file as `MONGODB_URI`

### 3. Set Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Enable Google+ API:
   - Go to "APIs & Services" → "Library"
   - Search for "Google+ API" and enable it
4. Create OAuth 2.0 credentials:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Choose "Web application"
   - Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
   - Copy the Client ID and Client Secret

### 4. Generate NextAuth Secret

Run this command to generate a secure secret:

```bash
openssl rand -base64 32
```

Or use an online generator: https://generate-secret.vercel.app/32

### 5. Create Environment File

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/devtype?retryWrites=true&w=majority
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-generated-secret-here
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### 6. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Troubleshooting

### MongoDB Connection Issues

- Make sure your IP address is whitelisted in MongoDB Atlas
- Check that your connection string is correct
- Verify your database user has read/write permissions

### OAuth Issues

- Ensure the redirect URI matches exactly: `http://localhost:3000/api/auth/callback/google`
- Check that Google+ API is enabled
- Verify your Client ID and Secret are correct

### Build Errors

- Make sure all dependencies are installed: `npm install`
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`
- Check Node.js version: `node --version` (should be 18+)

## Production Deployment

### Environment Variables for Production

When deploying to production (Vercel, Netlify, etc.):

1. Update `NEXTAUTH_URL` to your production URL
2. Add production redirect URI in Google Cloud Console
3. Set all environment variables in your hosting platform

### Example Production URLs

- Vercel: `https://your-app.vercel.app`
- Netlify: `https://your-app.netlify.app`
- Custom: `https://yourdomain.com`

## Next Steps

- Add more code snippets in `data/snippets.json`
- Customize themes in `store/themeStore.ts`
- Add more languages or features
- Deploy to production!

## Support

If you encounter any issues, check:
- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)

