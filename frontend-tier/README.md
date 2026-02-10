# Frontend Tier - React Application

## Purpose
This tier contains the **Presentation Layer**. It provides the user interface for interacting with the order placement system.

## Architecture
- **Tier**: Presentation/UI Layer
- **Technology**: React, JavaScript, HTML, CSS
- **Responsibility**: Display data, capture user input, send requests to backend
- **Communication**: Makes HTTP requests to Backend Tier via REST API

## Project Structure
```
frontend-tier/
├── package.json              # NPM dependencies and scripts
├── public/
│   └── index.html           # HTML template
└── src/
    ├── index.js             # React entry point
    ├── App.js               # Main application component
    ├── components/          # React components
    │   ├── OrderForm.js     # Form to create orders
    │   └── OrderList.js     # Display and manage orders
    └── services/            # API communication layer
        └── orderService.js  # Backend API calls
```

## Dependencies
- **React 18.2.0** - UI library
- **React DOM 18.2.0** - React rendering
- **Axios 1.6.0** - HTTP client for API calls
- **React Scripts 5.0.1** - Build tools

## Setup Instructions

### 1. Install Node.js and npm
```bash
# macOS
brew install node

# Verify installation
node --version
npm --version
```

### 2. Install Dependencies
```bash
cd frontend-tier

# Install all dependencies
npm install
```

### 3. Configure Backend URL
Edit `src/services/orderService.js` if your backend is running on a different URL:
```javascript
const API_BASE_URL = 'http://localhost:8080/order-placement-backend/api/orders';
```

### 4. Run Development Server
```bash
# Start React development server
npm start

# Application will open at: http://localhost:3000
```

### 5. Build for Production
```bash
# Create optimized production build
npm run build

# Output will be in the 'build' directory
```

## Features

### 1. Order Creation Form
- Input fields for customer details
- Product information
- Quantity and pricing
- Delivery address
- Real-time validation
- Success/error notifications

### 2. Order List Display
- View all orders in a table
- Sort by date (newest first)
- Color-coded status badges
- Real-time updates

### 3. Order Management
- Update order status via dropdown
- Delete orders with confirmation
- Automatic list refresh after actions

### 4. Responsive Design
- Clean, modern UI
- Mobile-friendly layout
- Intuitive user experience

## API Integration

The frontend communicates with the backend through the `orderService.js` module:

```javascript
// Get all orders
orderService.getAllOrders()

// Create new order
orderService.createOrder(orderData)

// Update order status
orderService.updateOrderStatus(orderId, status)

// Delete order
orderService.deleteOrder(orderId)
```

## Component Hierarchy

```
App (Main Container)
├── OrderForm (Create orders)
│   └── Uses orderService to POST data
└── OrderList (Display orders)
    └── Uses orderService to GET/PUT/DELETE data
```

## Styling

The application uses inline styles for simplicity. Key design elements:
- **Primary Color**: #007bff (Blue)
- **Success**: #28a745 (Green)
- **Warning**: #ffc107 (Yellow)
- **Danger**: #dc3545 (Red)
- **Background**: #f5f5f5 (Light Gray)

## Development Workflow

### Running the Application
1. Ensure backend is running on port 8080
2. Ensure database is running
3. Start frontend: `npm start`
4. Access at: http://localhost:3000

### Making Changes
1. Edit files in `src/` directory
2. Changes auto-reload in browser
3. Check browser console for errors

### Testing
```bash
# Run tests (if configured)
npm test
```

## Deployment Options

### Option 1: Static Hosting
```bash
# Build production files
npm run build

# Deploy 'build' folder to:
# - Netlify
# - Vercel
# - AWS S3
# - GitHub Pages
```

### Option 2: Serve with Backend
```bash
# Build production files
npm run build

# Copy build files to backend webapp directory
cp -r build/* ../backend-tier/src/main/webapp/

# Deploy backend WAR file (includes frontend)
```

### Option 3: Docker Container
```bash
# Create Dockerfile in frontend-tier directory
# Build and run container
```

## Environment Variables

Create `.env` file for configuration:
```
REACT_APP_API_URL=http://localhost:8080/order-placement-backend/api/orders
```

Access in code:
```javascript
const API_URL = process.env.REACT_APP_API_URL;
```

## Troubleshooting

### CORS Issues
If you see CORS errors:
1. Ensure backend servlet has CORS headers enabled
2. Check `OrderServlet.java` has:
   ```java
   response.setHeader("Access-Control-Allow-Origin", "*");
   ```

### Connection Refused
If frontend can't connect to backend:
1. Verify backend is running: `http://localhost:8080/order-placement-backend/api/orders`
2. Check backend URL in `orderService.js`
3. Ensure no firewall blocking port 8080

### Build Errors
If npm install fails:
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Clear npm cache: `npm cache clean --force`

## Notes
- This tier should NOT contain any business logic
- All data processing happens in the backend
- Frontend only handles presentation and user interaction
- Uses REST API for all backend communication
- Stateless - no session management in frontend