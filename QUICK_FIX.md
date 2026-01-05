# Quick Fix: Courses Not Showing

## The Problem
The database has 5 courses, but they're not showing in the frontend.

## Solution Steps

### 1. Make sure the server is running
```bash
cd server
npm run dev
```

You should see:
```
📁 Database URL: file:/Users/lukaskoenig/Documents/learniing-platform/server/prisma/dev.db
🚀 Server running on port 5000
📡 API available at http://localhost:5000/api
```

### 2. Test the API directly
Open a new terminal and run:
```bash
curl http://localhost:5000/api/courses
```

This should return a JSON array with 5 courses. If it doesn't, the server isn't running or can't access the database.

### 3. Check browser console
1. Open http://localhost:3000/courses
2. Press F12 to open Developer Tools
3. Go to the Console tab
4. Look for:
   - `🔄 Loading courses from API...`
   - `✅ Courses loaded: [array]`
   - Or error messages

### 4. Check Network tab
1. In Developer Tools, go to Network tab
2. Refresh the page
3. Look for a request to `/api/courses`
4. Click on it to see:
   - Status code (should be 200)
   - Response body (should have 5 courses)
   - Request URL (should be http://localhost:5000/api/courses)

### 5. Common Issues

**Issue: "Network Error" or "Failed to fetch"**
- Server isn't running → Start it with `cd server && npm run dev`
- Wrong port → Check server is on port 5000
- CORS error → Check server/src/index.ts has CORS enabled

**Issue: Empty array returned**
- Server can't access database → Check server logs for errors
- Database path wrong → Verify .env has correct DATABASE_URL
- Restart server after changing .env

**Issue: 404 Not Found**
- API route not registered → Check server/src/index.ts
- Wrong URL → Verify API_URL in client/lib/api.ts

## Verify Database
```bash
cd server
sqlite3 prisma/dev.db "SELECT COUNT(*) FROM Course;"
```
Should return: `5`

## Restart Everything
If nothing works, restart both:
```bash
# Terminal 1 - Server
cd server
npm run dev

# Terminal 2 - Client  
cd client
npm run dev
```

Then check browser console for detailed error messages.

