
# Blog App

A full-featured blog application built with Node.js, Express, MongoDB, and EJS.

## Features

- User authentication (signup/login)
- Create, read, update, and delete blog posts
- Admin dashboard for post management
- Responsive design
- Session management
- Form validation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm (comes with Node.js)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd Blog-App
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   SESSION_SECRET=your_session_secret
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5000`

## Tech Stack

- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT, bcrypt
- **Templating**: EJS
- **Styling**: Bootstrap

## Project Structure

```
Blog-App/
├── server/
│   ├── config/      # Configuration files
│   ├── controllers/ # Route controllers
│   ├── models/      # Database models
│   ├── routes/      # Route definitions
│   └── middleware/  # Custom middleware
├── public/          # Static files
├── views/           # EJS templates
│   ├── admin/       # Admin views
│   └── partials/    # Reusable view components
├── .env             # Environment variables
├── app.js           # Main application file
└── package.json
```

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm test` - Run tests (to be implemented)

## License

This project is licensed under the ISC License.

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Support

For support, please open an issue in the repository.
```

