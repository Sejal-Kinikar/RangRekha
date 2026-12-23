# Rang Rekha – Bridal Mehendi Artistry

## 1. Project Description

Rang Rekha is a bridal mehendi artistry website developed to showcase mehendi designs and packages and allow customers to submit booking requests online.

The website provides a platform where customers can explore different mehendi designs, view available packages and request appointments. The artist can log in to the admin dashboard to manage booking requests.

## 2. Features

- Attractive home page introducing Rang Rekha.
- Gallery displaying different mehendi designs.
- Different mehendi packages with pricing.
- Online booking request form.
- Admin login system.
- Admin dashboard to view booking requests.
- Ability to update booking status.
- MySQL database to store customer bookings, packages, gallery details and admin information.
- Responsive website design.

## 3. Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL
- phpMyAdmin

### Testing
- Selenium
- Python

## 4. Software Requirements

- Visual Studio Code
- Node.js and npm
- MySQL / WAMP Server
- Google Chrome
- Python
- Selenium

## 5. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/Sejal-Kinikar/RangRekha.git
```

### Step 2: Open the Project Folder

```bash
cd RangRekha
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Database Setup

1. Start the WAMP server.
2. Open phpMyAdmin.
3. Create a database named `rangrekha`.
4. Import the `database/schema.sql` file into the database.
5. Configure the database connection details.

### Step 5: Environment Configuration

Create a `.env` file in the main project folder and add the following configuration. Update the values according to your local setup.

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=rangrekha
SESSION_SECRET=your_private_session_secret
ADMIN_NAME=Rang Rekha Admin
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

**Note:** Keep your actual `.env` file private. Never upload passwords or secret keys to GitHub.

### Step 6: Run the Project

```bash
npm start
```

The server will run at:

`http://localhost:3000`

Open this URL in your browser to access the website.

### Admin Page

`http://localhost:3000/admin`

## 6. Dependencies

| Dependency | Purpose |
|---|---|
| Express | Backend web framework |
| mysql2 | MySQL database connectivity |
| dotenv | Environment variable management |
| express-session | Session management |
| bcryptjs | Password hashing |
| helmet | Security middleware |
| express-rate-limit | Login request rate limiting |
| nodemon | Development server utility |

Install all dependencies using:

```bash
npm install
```

## 7. Database Tables

The project contains the following main tables:

- **admins:** Stores administrator login information.
- **bookings:** Stores customer booking requests.
- **gallery:** Stores mehendi design information.
- **packages:** Stores mehendi package details and prices.

The `bookings` table is connected to the `packages` table through `package_id`, which references the package ID.

## 8. Admin Login Details

The administrator can access the dashboard through:

`http://localhost:3000/admin`

- **Username / Email:** Configured administrator email.
- **Password:** Configured administrator password.

Actual login credentials should be shared privately and should not be published in the GitHub repository.

## 9. Live Website

https://rangrekha.onrender.com/

## 10. GitHub Repository

https://github.com/Sejal-Kinikar/RangRekha

---

**Project Name:** Rang Rekha – Bridal Mehendi Artistry

**Project Type:** Web Application

**Purpose:** Mehendi design gallery and online bridal booking management system.