# SQLite Database Application

A simple user management system built with Python and SQLite.

## Features

- Create, read, update, and delete users
- Database initialization with proper table structure
- User validation and error handling
- Sample data creation for testing
- Clean code structure with separation of concerns

## Project Structure

```
sqlite_app/
├── main.py          # Main application entry point
├── database.py      # Database connection and operations
├── user.py          # User model and business logic
├── test_db.py       # Test script to verify functionality
└── README.md        # This file
```

## Requirements

- Python 3.x
- SQLite (built into Python's standard library)

## Installation

1. Clone or download this repository
2. Navigate to the `sqlite_app` directory
3. Run the application: `python main.py`

## Usage

The application provides an interactive menu with the following options:

1. **Create sample users** - Populate database with sample data
2. **View all users** - Display all users in the database
3. **Add new user** - Create a new user entry
4. **Update user** - Modify existing user details
5. **Delete user** - Remove a user from the database
6. **Exit** - Close the application

## Database Schema

The application uses a single `users` table with the following structure:

- `id` (INTEGER, PRIMARY KEY, AUTOINCREMENT)
- `name` (TEXT, NOT NULL)
- `email` (TEXT, NOT NULL, UNIQUE)
- `age` (INTEGER)

## Code Structure

### database.py
Contains functions for:
- Database initialization
- User creation, retrieval, update, and deletion
- Direct database operations

### user.py
Contains the `User` class with methods for:
- Creating user instances
- Saving users to database
- Retrieving all users
- Displaying users in formatted way
- Creating sample data

### main.py
Provides the interactive command-line interface for the application.

## Testing

Run `python test_db.py` to execute automated tests that verify:
- Database initialization
- User creation and retrieval
- User updates
- User deletion
- All database operations work correctly

## License

This project is created for educational purposes demonstrating SQLite database usage with Python.