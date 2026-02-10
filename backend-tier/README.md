# Backend Tier - Java Servlets

## Purpose
This tier contains the **Business Logic Layer**. It handles HTTP requests from the frontend, processes business logic, and communicates with the database tier.

## Architecture
- **Tier**: Application/Business Logic Layer
- **Technology**: Java Servlets, JDBC
- **Responsibility**: Process requests, validate data, execute business logic, interact with database
- **Communication**: 
  - Receives HTTP requests from Frontend Tier
  - Sends SQL queries to Database Tier

## Project Structure
```
backend-tier/
├── pom.xml                          # Maven build configuration
├── lib/                             # External JAR files (if not using Maven)
└── src/
    └── main/
        ├── java/
        │   └── com/
        │       └── orderplacement/
        │           ├── model/       # Data models (POJOs)
        │           │   └── Order.java
        │           ├── dao/         # Data Access Objects
        │           │   ├── DatabaseConnection.java
        │           │   └── OrderDAO.java
        │           └── servlet/     # Servlets (Controllers)
        │               └── OrderServlet.java
        └── webapp/
            └── WEB-INF/
                └── web.xml          # Deployment descriptor
```

## Dependencies
- **Java 11+**
- **Maven 3.6+**
- **PostgreSQL JDBC Driver** (postgresql-42.6.0.jar)
- **Gson** (for JSON processing)
- **Servlet API 4.0**

## Setup Instructions

### 1. Install Maven
```bash
# macOS
brew install maven

# Verify installation
mvn -version
```

### 2. Build the Project
```bash
cd backend-tier

# Clean and compile
mvn clean compile

# Package as WAR file
mvn clean package

# This creates: target/order-placement-backend.war
```

### 3. Configure Database Connection
Edit `src/main/java/com/orderplacement/dao/DatabaseConnection.java`:
```java
private static final String DB_URL = "jdbc:postgresql://localhost:5432/order_placement_db";
private static final String DB_USER = "postgres";
private static final String DB_PASSWORD = "your_password";
```

### 4. Deploy to IBM Liberty (or Tomcat)

#### Option A: IBM Liberty
```bash
# Install Liberty Maven Plugin dependencies
mvn liberty:create

# Deploy and run
mvn liberty:run

# Access at: http://localhost:9080/order-placement-backend/api/orders
```

#### Option B: Tomcat
```bash
# Copy WAR file to Tomcat webapps directory
cp target/order-placement-backend.war $CATALINA_HOME/webapps/

# Start Tomcat
$CATALINA_HOME/bin/startup.sh

# Access at: http://localhost:8080/order-placement-backend/api/orders
```

## API Endpoints

### Base URL
```
http://localhost:8080/order-placement-backend/api/orders
```

### Endpoints

#### 1. Get All Orders
```
GET /api/orders
Response: Array of order objects
```

#### 2. Get Order by ID
```
GET /api/orders/{id}
Response: Single order object
```

#### 3. Get Orders by Customer Email
```
GET /api/orders?email={email}
Response: Array of order objects
```

#### 4. Create New Order
```
POST /api/orders
Content-Type: application/json

Request Body:
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "productName": "Laptop",
  "quantity": 1,
  "unitPrice": 50000.00,
  "deliveryAddress": "123 Main St",
  "phoneNumber": "9876543210"
}

Response: Created order object with ID
```

#### 5. Update Order Status
```
PUT /api/orders/{id}
Content-Type: application/json

Request Body:
{
  "status": "SHIPPED"
}

Response: Success message
```

#### 6. Delete Order
```
DELETE /api/orders/{id}
Response: Success message
```

## Testing the API

### Using curl
```bash
# Get all orders
curl http://localhost:8080/order-placement-backend/api/orders

# Create new order
curl -X POST http://localhost:8080/order-placement-backend/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Jane Smith",
    "customerEmail": "jane@example.com",
    "productName": "Mouse",
    "quantity": 2,
    "unitPrice": 500.00,
    "deliveryAddress": "456 Oak Ave",
    "phoneNumber": "9876543211"
  }'

# Get order by ID
curl http://localhost:8080/order-placement-backend/api/orders/1

# Update order status
curl -X PUT http://localhost:8080/order-placement-backend/api/orders/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "SHIPPED"}'

# Delete order
curl -X DELETE http://localhost:8080/order-placement-backend/api/orders/1
```

## Key Components

### 1. Model Layer (model/)
- **Order.java**: POJO representing order entity
- Contains getters/setters for all order fields

### 2. Data Access Layer (dao/)
- **DatabaseConnection.java**: Manages PostgreSQL connections
- **OrderDAO.java**: Handles all database CRUD operations
- Uses JDBC PreparedStatements to prevent SQL injection

### 3. Controller Layer (servlet/)
- **OrderServlet.java**: Handles HTTP requests
- Maps URLs to business logic
- Returns JSON responses
- Implements RESTful API design

## CORS Configuration
The servlet includes CORS headers to allow frontend access:
```java
response.setHeader("Access-Control-Allow-Origin", "*");
```

## Notes
- This tier should NOT contain any UI/presentation logic
- All business logic and validation happens here
- Database credentials should be externalized (use environment variables in production)
- The WAR file can be deployed to any Java servlet container (Tomcat, Jetty, IBM Liberty, etc.)