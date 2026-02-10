# Order Placement System - 3-Tier Architecture

A complete enterprise-grade order placement system demonstrating proper 3-tier architecture with clear separation of concerns.

## 🏗️ Architecture Overview

This project implements a **true 3-tier architecture** where each tier is completely independent and can be deployed separately:

```
┌─────────────────────────────────────────────────────────────┐
│                   TIER 3: PRESENTATION LAYER                 │
│                                                              │
│  Technology: React (JavaScript)                              │
│  Responsibility: User Interface & User Experience            │
│  Location: frontend-tier/                                    │
│  Port: 3000 (dev) or served with backend                     │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP/REST API (JSON)
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   TIER 2: BUSINESS LOGIC LAYER               │
│                                                              │
│  Technology: Java Servlets + JDBC                            │
│  Responsibility: Business Logic & Data Processing            │
│  Location: backend-tier/                                     │
│  Port: 8080 (Tomcat) or 9080 (IBM Liberty)                  │
│  Deployment: WAR file                                        │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ JDBC (SQL)
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   TIER 1: DATA LAYER                         │
│                                                              │
│  Technology: PostgreSQL                                      │
│  Responsibility: Data Persistence & Storage                  │
│  Location: database-tier/                                    │
│  Port: 5432                                                  │
└─────────────────────────────────────────────────────────────┘
```

## 📋 Features

### Order Management
- ✅ Create new orders with customer details
- ✅ View all orders in a responsive table
- ✅ Update order status (PENDING → CONFIRMED → SHIPPED → DELIVERED)
- ✅ Delete orders with confirmation
- ✅ Real-time order list updates

### Technical Features
- ✅ RESTful API design
- ✅ CRUD operations (Create, Read, Update, Delete)
- ✅ JSON data exchange
- ✅ CORS enabled for cross-origin requests
- ✅ Prepared statements (SQL injection prevention)
- ✅ Connection pooling ready
- ✅ Responsive UI design

## 🗂️ Project Structure

```
order-placement-system/
├── README.md                    # This file
├── DEPLOYMENT.md                # Deployment guide
│
├── database-tier/               # TIER 1: Database
│   ├── README.md
│   └── schema.sql              # PostgreSQL schema
│
├── backend-tier/                # TIER 2: Backend
│   ├── README.md
│   ├── pom.xml                 # Maven configuration
│   ├── lib/                    # External JARs (if not using Maven)
│   └── src/
│       └── main/
│           ├── java/
│           │   └── com/orderplacement/
│           │       ├── model/           # Data models
│           │       │   └── Order.java
│           │       ├── dao/             # Data access
│           │       │   ├── DatabaseConnection.java
│           │       │   └── OrderDAO.java
│           │       └── servlet/         # Controllers
│           │           └── OrderServlet.java
│           └── webapp/
│               └── WEB-INF/
│                   └── web.xml
│
└── frontend-tier/               # TIER 3: Frontend
    ├── README.md
    ├── package.json            # NPM configuration
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js            # Entry point
        ├── App.js              # Main component
        ├── components/         # React components
        │   ├── OrderForm.js
        │   └── OrderList.js
        └── services/           # API layer
            └── orderService.js
```

## 🚀 Quick Start

### Prerequisites
- Java 11+
- Maven 3.6+
- PostgreSQL 12+
- Node.js 14+ & npm
- IBM Liberty (auto-downloaded by Maven) or Apache Tomcat

### ⚡ Super Quick Start with Liberty
```bash
# Start backend with Liberty (Maven downloads it automatically)
./start-liberty.sh

# In a new terminal, start frontend
cd frontend-tier
cp .env.liberty .env
npm install
npm start
```

**See [RUN_WITH_LIBERTY.md](RUN_WITH_LIBERTY.md) for detailed Liberty instructions.**

### 1. Database Setup (5 minutes)
```bash
# Start PostgreSQL
brew services start postgresql  # macOS
# or
sudo systemctl start postgresql  # Linux

# Create database and schema
psql postgres
CREATE DATABASE order_placement_db;
\c order_placement_db
\i database-tier/schema.sql
\q
```

### 2. Backend Setup (5 minutes)
```bash
cd backend-tier

# Configure database connection
# Edit: src/main/java/com/orderplacement/dao/DatabaseConnection.java
# Update DB_PASSWORD with your PostgreSQL password

# Build WAR file
mvn clean package

# Deploy to Tomcat
cp target/order-placement-backend.war $CATALINA_HOME/webapps/
$CATALINA_HOME/bin/startup.sh

# Verify: http://localhost:8080/order-placement-backend/api/orders
```

### 3. Frontend Setup (5 minutes)
```bash
cd frontend-tier

# Install dependencies
npm install

# Start development server
npm start

# Access: http://localhost:3000
```

## 📚 Documentation

Each tier has its own detailed README:

- **[Database Tier README](database-tier/README.md)** - PostgreSQL setup and schema
- **[Backend Tier README](backend-tier/README.md)** - Java Servlets and API documentation
- **[Frontend Tier README](frontend-tier/README.md)** - React application guide
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete deployment guide for IBM Liberty/Tomcat

## 🔌 API Endpoints

Base URL: `http://localhost:8080/order-placement-backend/api/orders`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/{id}` | Get order by ID |
| GET | `/api/orders?email={email}` | Get orders by customer email |
| POST | `/api/orders` | Create new order |
| PUT | `/api/orders/{id}` | Update order status |
| DELETE | `/api/orders/{id}` | Delete order |

### Example API Calls

**Create Order:**
```bash
curl -X POST http://localhost:8080/order-placement-backend/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "productName": "Laptop",
    "quantity": 1,
    "unitPrice": 50000.00,
    "deliveryAddress": "123 Main St, City",
    "phoneNumber": "9876543210"
  }'
```

**Get All Orders:**
```bash
curl http://localhost:8080/order-placement-backend/api/orders
```

## 🎯 Key Concepts Demonstrated

### 1. Clear Tier Separation ✅ IMPORTANT
- **Frontend (Tier 3)**: React - Only handles UI/UX, **NO servlets, NO business logic**
- **Backend (Tier 2)**: Java Servlets - Only handles business logic, **NO UI code**
- **Database (Tier 1)**: PostgreSQL - Only handles data storage, **NO business logic**

**✅ Servlets are ONLY in the Backend Tier (Tier 2)**
- This is the correct 3-tier architecture
- Servlets handle business logic and API endpoints
- Frontend communicates with servlets via REST API
- No servlets in frontend or database tiers

### 2. Communication Between Tiers
- Frontend ↔ Backend: HTTP/REST API (JSON)
- Backend ↔ Database: JDBC (SQL)

### 3. Technology Stack
- **Presentation**: React (can be replaced with Angular, Vue, etc.)
- **Business Logic**: Java Servlets (can be replaced with Spring Boot, etc.)
- **Data**: PostgreSQL (can be replaced with MySQL, Oracle, etc.)

### 4. Deployment
- Each tier can be deployed independently
- Backend packaged as WAR file
- Frontend can be served separately or with backend
- Database runs as separate service

## 🔧 Technologies Used

### Tier 1: Database
- PostgreSQL 12+
- SQL

### Tier 2: Backend
- Java 11
- Java Servlets 4.0
- JDBC
- Maven
- Gson (JSON processing)
- PostgreSQL JDBC Driver

### Tier 3: Frontend
- React 18
- JavaScript (ES6+)
- Axios (HTTP client)
- HTML5/CSS3

## 📦 Build & Deployment

### Backend WAR File
```bash
cd backend-tier
mvn clean package
# Output: target/order-placement-backend.war
```

### Frontend Production Build
```bash
cd frontend-tier
npm run build
# Output: build/ directory
```

### Deploy to IBM Liberty
```bash
# See DEPLOYMENT.md for detailed instructions
mvn liberty:run
```

### Deploy to Tomcat
```bash
# Copy WAR to Tomcat webapps
cp backend-tier/target/order-placement-backend.war $CATALINA_HOME/webapps/
$CATALINA_HOME/bin/startup.sh
```

## 🧪 Testing

### Test Database Connection
```bash
psql -U postgres -d order_placement_db -c "SELECT * FROM orders;"
```

### Test Backend API
```bash
curl http://localhost:8080/order-placement-backend/api/orders
```

### Test Frontend
```bash
# Open browser
open http://localhost:3000
```

## 🐛 Troubleshooting

### Common Issues

**1. Database Connection Failed**
- Check PostgreSQL is running: `pg_isready`
- Verify credentials in `DatabaseConnection.java`
- Check database exists: `psql -l`

**2. Backend 404 Error**
- Verify WAR file deployed: `ls $CATALINA_HOME/webapps/`
- Check logs: `tail -f $CATALINA_HOME/logs/catalina.out`

**3. Frontend CORS Error**
- Ensure backend servlet has CORS headers enabled
- Check `OrderServlet.java` doOptions() method

**4. Frontend Can't Connect to Backend**
- Verify backend URL in `orderService.js`
- Check backend is running and accessible

## 📈 Future Enhancements

- [ ] Add authentication/authorization (JWT)
- [ ] Implement pagination for order list
- [ ] Add search and filter functionality
- [ ] Email notifications for order status changes
- [ ] Add order history tracking
- [ ] Implement caching (Redis)
- [ ] Add unit and integration tests
- [ ] Docker containerization
- [ ] CI/CD pipeline setup
- [ ] API documentation (Swagger/OpenAPI)

## 🤝 Contributing

This is an educational project demonstrating 3-tier architecture. Feel free to:
- Fork the repository
- Create feature branches
- Submit pull requests
- Report issues

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Created as a demonstration of proper 3-tier architecture implementation.

## 📞 Support

For questions or issues:
1. Check the tier-specific README files
2. Review DEPLOYMENT.md for setup issues
3. Check logs in respective tier directories
4. Verify all services are running

---

## 🎓 Learning Objectives

This project demonstrates:
1. ✅ **Separation of Concerns**: Each tier has a single responsibility
2. ✅ **Loose Coupling**: Tiers communicate through well-defined interfaces
3. ✅ **Scalability**: Each tier can be scaled independently
4. ✅ **Maintainability**: Changes in one tier don't affect others
5. ✅ **Technology Independence**: Each tier can use different technologies
6. ✅ **Deployment Flexibility**: Tiers can be deployed on different servers

---

**Happy Coding! 🚀**