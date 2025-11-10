import React from "react";
import { Card } from "react-bootstrap";

// Help page component: explains app usage for users
export default function Help() {
  return (
    <div className="app-container py-4">
      <Card>
        <Card.Body>
          <Card.Title>Help & Usage</Card.Title>
          <h6>Navigation</h6>
          <p>
            The fixed header contains links to Dashboard, Add Event and Help.
            Use them to move around the app.
          </p>

          <h6>Register / Login</h6>
          <p>
            Create an account using Register (name, email, username, password).
            Emails are validated with a basic regex. After registering, use
            Login with your username/password.
          </p>

          <h6>Adding events</h6>
          <p>
            From Dashboard or Add Event you can add events. Required: name,
            date, time. Optional: location and description.
          </p>

          <h6>Edit & Delete</h6>
          <p>
            Click Edit to load an event into the quick-add form and update it.
            Click Delete to remove the event. All changes update the app state
            immediately and are saved into Local Storage.
          </p>

          <h6>Data persistence</h6>
          <p>
            Events are stored in the browser's Local Storage and are scoped to
            usernames (key format <code>pep_events_{"{username}"}</code>), while
            registered users are stored at <code>pep_users</code>. Logging out
            removes the in-memory user but leaves stored data intact.
          </p>

          <h6>Tips for organising events</h6>
          <ul>
            <li>Keep clear names (e.g. "Dentist — Dr Smith")</li>
            <li>Use the description for agenda or invite links</li>
            <li>
              Set location to "Online" or a physical address to group events
            </li>
            <li>Remove past events to keep the list tidy</li>
          </ul>
        </Card.Body>
      </Card>
    </div>
  );
}
