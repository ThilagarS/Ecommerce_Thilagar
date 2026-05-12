# ShopNest

ShopNest is a full-stack eCommerce web application built to demonstrate a beginner-friendly yet complete shopping platform. It incorporates modern web development practices including a responsive UI, dark mode toggle, and secure backend APIs.

## Technology Stack

### Frontend
- **React.js (Vite)**: For building a fast, dynamic user interface.
- **Tailwind CSS**: Utility-first CSS framework for rapid UI styling and responsiveness.
- **React Router DOM**: For seamless client-side routing.
- **Axios**: To handle HTTP requests to the backend.
- **Context API**: For global state management (Authentication and Theme).

### Backend
- **Java Spring Boot**: Framework to create RESTful APIs efficiently.
- **Spring Security & JWT**: For robust role-based authentication and authorization.
- **Spring Data JPA & Hibernate**: ORM for database interactions.
- **MySQL**: Relational database to store user, product, and order data.
- **Lombok**: To reduce boilerplate Java code.

## Application Structure

### `shopnest-frontend/`
- `src/components/`: Reusable UI elements like `Navbar` and `ProductCard`.
- `src/pages/`: Main application views (`Home`, `ProductDetails`, `Cart`, `Checkout`, `AdminDashboard`, etc.).
- `src/context/`: Contains `AuthContext` to manage user login state, theme mode, and cart count globally.
- `src/utils/`: Includes `api.js` to configure Axios instance with interceptors for attaching JWT tokens.

### `shopnest-backend/`
- `model/`: Entity classes mapped to database tables (`User`, `Product`, `Order`, `CartItem`, etc.).
- `repository/`: Spring Data JPA interfaces for database operations.
- `controller/`: REST endpoints exposing operations for auth, products, orders, and cart.
- `security/`: Configurations for JWT generation, validation, and Spring Security filter chains.
- `DataInitializer.java`: Automatically inserts an admin account, a test user, and sample products into the database on application startup.

## Features
- **User Authentication**: Register and login functionality with JWT tokens.
- **Product Catalog**: Browse products, search functionality, and sorting.
- **Shopping Cart**: Add products, update quantities, and remove items.
- **Checkout Process**: Submit shipping details to place an order.
- **Admin Dashboard**: View and delete products (accessible only to ADMIN roles).
- **Responsive Design**: Optimized for mobile and desktop screens.
- **Dark Mode**: Built-in light/dark theme toggle.

## Setup Instructions

### Prerequisites
- Node.js & npm installed
- Java Development Kit (JDK) 17 installed
- MySQL Server installed and running on port 3306

### Running the Backend
1. Open MySQL and ensure you can create a database (or let Spring Boot create it if user permissions allow).
2. Open terminal in `shopnest-backend`.
3. Run `./mvnw spring-boot:run` (or use your IDE to run `ShopnestBackendApplication`).
4. The backend will start on `http://localhost:8080`.

### Running the Frontend
1. Open terminal in `shopnest-frontend`.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the Vite development server.
4. The frontend will be accessible at `http://localhost:5173`.

### Default Credentials
- **Admin**: admin@shopnest.com / admin123
- **User**: user@shopnest.com / user123
