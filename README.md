# Real Estate Buyer Portal

A full-stack web application designed for a real estate broker to let potential buyers register, browse featured properties, and manage their own list of favourites.

## Features Implemented
- **User Authentication:** 
  - Register with name, email, and password.
  - Login using email and password.
  - Password hashed via **bcrypt** before storing in MongoDB.
  - JWT generation on login, stored in `localStorage` securely handling session persistence.
- **Buyer Dashboard:**
  - Displays the actively logged-in user's name and role based on JWT claims.
  - Lists featured properties dynamically fetched from the database backend.
  - Sidebar showing the user's specific favourites.
  - Users can ADD featured properties to their favourites visually.
  - Users can REMOVE their active favourites directly from the dashboard.
- **Backend API & DB Security:**
  - All favourite CRUD operations are tied strictly to the `req.user.id` authenticated via the JWT middleware, preventing users from seeing or altering other users' liked properties.
  - Missing field validations and 400 Bad Request responses attached.
  - Tiny DB architecture employing `User`, `Property`, and `Favourite` collections through **Mongoose**.

## Prerequisites
- Node.js installed
- MongoDB URI set either locally or a remote cluster

## How to Run the App

1. **Install Dependencies**
   Navigate to both the `backend` and `frontend` folders and install the respective dependencies:
   ```bash
   # In the backend directory
   cd backend
   npm install
   
   # In the frontend directory
   cd frontend
   pnpm install
   ```

2. **Configure Environment Variables**
   Inside the `backend` directory, verify you have a `.env` file containing:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/realestate
   JWT_SECRET=your_jwt_strong_secret
   ```

3. **Start the Backend Server**
   To run the express server:
   ```bash
   cd backend
   npm run dev
   ```

4. **Seed Properties Data (Optional)**
   You can populate the database with properties using CURL while the server is running:
   ```bash
   curl -X POST http://localhost:5000/api/properties/seed
   ```

5. **Start the Frontend Application**
   Open a separate console, and run Vite:
   ```bash
   cd frontend
   pnpm dev
   ```

6. Open your browser and navigate to `http://localhost:5173/`.

## Example Flows

### Flow 1: Sign up -> Login -> Add a property to Favourites
1. Open the application. You will be greeted by the Login screen.
2. Click **"Sign up"** at the bottom snippet area.
3. Provide your name, email, and a desired password. Click **"Sign Up"**.
4. You will be successfully registered! Navigate back to the **Log in** UI.
5. Provide your credentials and click **"Sign In"**. You will be securely navigated to the Dashboard interface.
6. The dashboard will display all mock listings fetched off the database. Look for "Modern Duplex" and click the love icon button to "Add Favourite".
7. Observe as it is instantly registered and saved under "Your Favourites" via the backend!

### Flow 2: Remove a Favourite
1. While logged in on the Dashboard, glance at the "Your Favourites" side drawer displaying your saved selections.
2. Hover over any of the property list items inside your favourites to reveal a tiny "Remove/Trash" icon.
3. Click the icon. The item is securely deleted from the backend API solely under your user ownership, updating the list immediately UI-side.
