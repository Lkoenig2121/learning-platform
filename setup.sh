#!/bin/bash

echo "🚀 Setting up Learning Platform..."

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install server dependencies
echo "📦 Installing server dependencies..."
cd server
npm install

# Install client dependencies
echo "📦 Installing client dependencies..."
cd ../client
npm install

# Setup Prisma
echo "🗄️  Setting up database..."
cd ../server
npx prisma generate
npx prisma migrate dev --name init

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
  echo "📝 Creating .env file..."
  cp .env.example .env
  echo "⚠️  Please edit server/.env and set JWT_SECRET"
fi

# Create client .env.local if it doesn't exist
cd ../client
if [ ! -f .env.local ]; then
  echo "📝 Creating .env.local file..."
  echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local
fi

cd ..

echo "✅ Setup complete!"
echo ""
echo "To start the development servers, run:"
echo "  npm run dev"
echo ""
echo "This will start:"
echo "  - Backend server on http://localhost:5000"
echo "  - Frontend on http://localhost:3000"

