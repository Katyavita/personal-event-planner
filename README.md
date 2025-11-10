# Personal Event Planner (React + Vite)

A responsive and interactive web application that helps users organise and manage personal or professional events such as meetings, appointments, or social gatherings.  

This project was built as a **capstone project** to demonstrate skills in **React, JSX, JavaScript, Context API, and responsive design** using **Vite** as the build tool.

---

## Project Overview

The **Personal Event Planner** allows users to:
- Create an account and log in securely
- Add, edit, and delete events
- View upcoming events in a clear, organised dashboard
- Access a help page explaining how to use the app

The project showcases:
- **Functional React components**
- **State management with Context API**
- **Dynamic rendering using `array.map()`**
- **Navigation using React Router**
- **Responsive design** with React Bootstrap

---

## User Features

- **User Registration**
  - Users can create an account by entering their **name, email, username, and password**.
  - Validation ensures all fields are filled and the email is in the correct format.

- **Login**
  - Once registered, users can log in with their username and password.
  - After login, they are redirected to their **Dashboard**.

- **Dashboard**
  - Displays all upcoming events in an organised list or calendar-style layout.
  - Users can edit or delete events directly from the dashboard.

---

## Event Management

- **Add Events:** Users can add new events by entering:
  - Event Name
  - Date
  - Time
  - Location
  - Description

- **Edit / Update Events:** Users can modify existing event details.

- **Delete Events:** Users can remove events from their dashboard.

- **Real-Time Updates:** All changes instantly update the app’s state and reflect in the UI using React’s Context API.

---

## Navigation

A **fixed header** remains visible at the top of the page at all times.  
Navigation links include:
- **Dashboard**
- **Add Event**
- **Help**
- **Logout**

---

## Help Section

The Help section provides clear instructions for:
- Registering an account  
- Logging in and accessing the dashboard  
- Adding, editing, and deleting events  
- Tips for staying organised  

---

## State Management (Context API)

The app uses **React’s Context API** for:
- Managing user login status globally  
- Storing and updating the list of events  

This ensures a consistent and efficient state across all components.

---

## Responsive Design

The interface is designed with **React Bootstrap** and custom CSS for a smooth, mobile-friendly experience:
- Works well on both desktop and mobile devices  
- Uses a simple, clean, and professional layout  

---

## Technologies Used

- **React** (functional components, hooks)
- **Vite** (for fast development and build)
- **React Router DOM** (page navigation)
- **React Bootstrap / Bootstrap** (responsive UI)
- **Context API** (global state management)
- **LocalStorage** (temporary data persistence)

---

## Installation and Setup

### Requirements
- Node.js **v18+** recommended
- npm (comes with Node.js)

### Steps
1. **Clone the repository** or create the project folder:
   ```bash
   git clone <your-repository-link>
   cd personal-event-planner
