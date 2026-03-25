# Note:

When working on the actual app, work within the `chat-app` directory.

---

## Branching Guidelines

Features should be developed using separate branches to minimize conflicts and maintain clarity.

**Branch naming convention:**

feature/{feature-name} (Ex. feature/authentication)

## Commit History

### Initial Commit (main)

#### Server Status

The server setup is currently in progress:

- Express initialized
- MongoDB connection completed
- Routes implemented
- User Registration, Login, and Logout API Endpoints Implemented

#### API Endpoints

User Route: "/api/v1/users" with endpoints:

- "/register", user registration (@param String username, @param String email, @param String password)
- "/login", user login (@param String email, @param String password)
- "/logout", user logout (@param String email)
