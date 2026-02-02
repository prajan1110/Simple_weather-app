# Weather App

A web application that provides weather information for cities worldwide with user authentication.

## About the Project

This Weather App is built using Node.js, Express.js, and EJS templating. It allows users to:

- Register and login to access the application
- Search for current weather conditions by city name
- View weather details including temperature, description, and weather icons
- Secure session-based authentication

The app integrates with the OpenWeatherMap API to fetch real-time weather data.

## Features

- User registration and authentication
- Session management
- Weather search by city
- Responsive web interface
- SQLite database for user storage

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd weatherproj
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy the `.env` file (already configured with API key)
   - The OpenWeatherMap API key is already provided

## Running the Project

1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:5000
   ```

3. Register a new account or login with existing credentials

## Login Credentials

Since this is a user registration-based system, there are no default login credentials. To use the application:

1. **Register**: Visit the registration page to create a new account
2. **Login**: Use your registered username and password to access the weather features

## Usage

1. After logging in, you'll see the main weather search page
2. Enter a city name in the search box
3. Click "Get Weather" to fetch current weather information
4. View the weather details including temperature and conditions

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: SQLite
- **Authentication**: bcrypt for password hashing, express-session
- **Frontend**: EJS templating, CSS
- **API**: OpenWeatherMap API

## Project Structure

```
weatherproj/
├── app.js              # Main application file
├── db.js               # Database configuration
├── package.json        # Dependencies and scripts
├── .env                # Environment variables
├── routes/
│   ├── auth.js         # Authentication routes
│   └── weather.js      # Weather API routes
├── views/              # EJS templates
│   ├── index.ejs       # Main weather page
│   ├── login.ejs       # Login page
│   └── register.ejs    # Registration page
├── public/             # Static files
│   ├── css/
│   └── icons/
└── sessions/           # Session storage
```

## API Key

The application uses OpenWeatherMap API. The API key is already configured in the `.env` file. If you need to use your own API key:

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Replace the `API_KEY` value in `.env`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.