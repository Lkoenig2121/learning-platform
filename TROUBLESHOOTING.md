# Troubleshooting: Courses Not Showing

## Quick Checks

1. **Is the server running?**
   ```bash
   cd server
   npm run dev
   ```
   You should see: `🚀 Server running on port 5000`

2. **Is the frontend running?**
   ```bash
   cd client
   npm run dev
   ```
   You should see: `Ready on http://localhost:3000`

3. **Check browser console**
   - Open http://localhost:3000
   - Open Developer Tools (F12)
   - Check the Console tab for errors
   - Look for messages like "Loading courses from API..." and "Courses loaded:"

4. **Test the API directly**
   ```bash
   curl http://localhost:5000/api/courses
   ```
   This should return a JSON array of courses.

5. **Verify database has courses**
   ```bash
   cd server
   sqlite3 prisma/dev.db "SELECT COUNT(*) FROM Course;"
   ```
   Should return: `5`

## Common Issues

### Issue: "No courses available yet"
**Solution**: 
- Make sure both server and client are running
- Check browser console for API errors
- Verify the server can access the database (check server logs)

### Issue: CORS errors in browser
**Solution**: 
- Make sure server is running on port 5000
- Check server/src/index.ts has CORS configured for localhost:3000

### Issue: Database connection errors
**Solution**:
- Check server/.env has correct DATABASE_URL
- Should be: `DATABASE_URL="file:/Users/lukaskoenig/Documents/learniing-platform/server/prisma/dev.db"`
- Restart the server after changing .env

### Issue: API returns empty array
**Solution**:
- Run the seed script again: `cd server && npm run seed`
- Check server logs for database errors
- Verify database file exists: `ls -lh server/prisma/dev.db`

## Debug Steps

1. **Check server logs** when loading the page
   - Look for "Fetching courses from database..."
   - Look for "Found X courses"

2. **Check browser Network tab**
   - Look for request to `/api/courses`
   - Check if it returns 200 status
   - Check the response body

3. **Verify database**
   ```bash
   cd server
   sqlite3 prisma/dev.db "SELECT id, title FROM Course;"
   ```

