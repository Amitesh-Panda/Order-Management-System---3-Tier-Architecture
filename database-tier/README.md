# Database Tier - PostgreSQL

## Purpose
This tier is responsible for **data persistence only**. It contains the database schema and setup instructions.

## Architecture
- **Tier**: Data/Persistence Layer
- **Technology**: PostgreSQL
- **Responsibility**: Store and retrieve order data

## Setup Instructions

### 1. Install PostgreSQL
```bash
# macOS
brew install postgresql

# Start PostgreSQL service
brew services start postgresql
```

### 2. Create Database
```bash
# Connect to PostgreSQL
psql postgres

# Create database
CREATE DATABASE order_placement_db;

# Connect to the database
\c order_placement_db

# Run the schema file
\i schema.sql

# Verify tables
\dt
```

### 3. Database Configuration
- **Database Name**: order_placement_db
- **Default Port**: 5432
- **Default User**: postgres

### 4. Connection Details for Backend Tier
```
JDBC URL: jdbc:postgresql://localhost:5432/order_placement_db
Driver Class: org.postgresql.Driver
Username: postgres
Password: (your postgres password)
```

## Schema Overview

### Orders Table
- `order_id` (Primary Key, Auto-increment)
- `customer_name`
- `customer_email`
- `product_name`
- `quantity`
- `unit_price`
- `total_amount`
- `order_status`
- `order_date`
- `delivery_address`
- `phone_number`

## Notes
- This tier should NOT contain any business logic
- Only SQL scripts and database configuration
- Backend tier will connect to this database using JDBC