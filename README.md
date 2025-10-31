# CA2
## Table of Contents
- [CA2](#ca2)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
  - [Features](#features)
  - [Setup](#setup)
  - [What changed from CA1 to CA2](#what-changed-from-ca1-to-ca2)


## Overview
This project is a continuation of the CA1 project, which is a web application designed to manage user data, vulnerabilities, reports, game users, and quests. The application provides a user-friendly interface for interacting with these entities and includes features for data management and reporting.

## Features
- **Home Page**: Displays a welcome message and provides navigation to other sections.
- **Login Page**: Allows users to log in with their credentials.
- **Register Page**: Enables new users to create an account.
- **Quests Page**: Lists all quests available and able to create new quests.
- **Vulnerabilities Page (Admin Only page)**: Create a new vulnerability for users to report
- **Reports Page**: Displays all vulnerabilities created by admin and allows users to report vulnerabilities.
- **PVP page**: Allows users to engage in player-versus-player battles.
- **Reviews Page**: Users can review the game and provide feedback.
- **User Profile Page**: Displays user information and dynamically updates based on user actions.
- **Logout Functionality**: Allows users to log out of the application. 

## Setup
To set up the project, follow these steps:
1. Clone the repository:
   ```bash
   git clone https://github.com/ST0503-BED/bed-ca2-Justclf
   ```
2. Navigate to the project directory:
   ```bash
   cd bed-ca2-Justclf
   ```
3. Install the required dependencies:
   ```bash
   npm install bcypt dotenv express jsonwebtoken mysql2 nodemon
   ```
4. Create a `.env` file in the root directory and add your database configuration:
   ```plaintext
   DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=Password
    DB_DATABASE=CA2
    JWT_SECRET_KEY=Salting
    JWT_EXPIRES_IN=24h
    JWT_ALGORITHM=HS256
   ```
5. Input the following command in `.package.json` to start the server:
   ```json
    "init_tables": "node src/configs/createSchema.js && node src/configs/initTables.js",
    "start": "node index.js",
    "dev": "nodemon index.js"
    ```
6. Create the database schema
    ```bash
    npm run init_tables
    ```
7. Start the server:
   ```bash
   npm run dev
   ```

## What changed from CA1 to CA2
- Added new endpoints. (pvpRoutes, reviewRoutes, questProgressRoutes)
- Added frontend
- Dynamic quest, user profile, vulnerability pages