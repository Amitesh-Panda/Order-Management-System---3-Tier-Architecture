# Frontend Troubleshooting Guide

## Error: "react-scripts: command not found"

### Solution:
This error occurs when `react-scripts` is not installed. Follow these steps:

```bash
# Navigate to frontend directory
cd order-placement-system/frontend-tier

# Delete node_modules and package-lock.json (if they exist)
rm -rf node_modules package-lock.json

# Install dependencies
npm install

# Verify installation
ls node_modules/.bin/react-scripts
# Should show: node_modules/.bin/react-scripts

# Now try running
npm start
```

### If npm install fails:

```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install

# If still fails, check Node.js version
node --version
# Should be v14 or higher

# Update npm
npm install -g npm@latest
```

## Starting the Frontend

### Method 1: Using npm (Recommended)
```bash
cd order-placement-system/frontend-tier
npm start
```

### Method 2: Using npx directly
```bash
cd order-placement-system/frontend-tier
npx react-scripts start
```

### Method 3: Using the start script
```bash
cd order-placement-system/frontend-tier
./start.sh
```

## Common Issues

### Issue 1: Port 3000 already in use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or run on different port
PORT=3001 npm start
```

### Issue 2: Module not found errors
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue 3: Cannot connect to backend
- Ensure backend is running on port 8080
- Check backend URL in `src/services/orderService.js`
- Verify CORS is enabled in backend servlet

### Issue 4: npm warnings about vulnerabilities
```bash
# These are mostly from react-scripts dependencies
# For development, you can ignore them
# For production, run:
npm audit fix
```

## Verification Steps

1. **Check Node.js and npm:**
   ```bash
   node --version  # Should be v14+
   npm --version   # Should be v6+
   ```

2. **Check dependencies installed:**
   ```bash
   ls node_modules | wc -l
   # Should show 1000+ packages
   ```

3. **Check react-scripts:**
   ```bash
   ls node_modules/.bin/react-scripts
   # Should exist
   ```

4. **Test start command:**
   ```bash
   npm start
   # Should start development server
   ```

## Success Indicators

When frontend starts successfully, you should see:
```
Compiled successfully!

You can now view order-placement-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use npm run build.

webpack compiled successfully
```

## Getting Help

If issues persist:
1. Check Node.js version: `node --version`
2. Check npm version: `npm --version`
3. Clear cache: `npm cache clean --force`
4. Reinstall Node.js from: https://nodejs.org/
5. Check the main INSTALLATION_GUIDE.md