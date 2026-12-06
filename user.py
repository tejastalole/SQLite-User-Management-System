from database import get_all_users, get_user_by_id, create_user, update_user, delete_user

class User:
    """User model representing a user in the system"""
    
    def __init__(self, id=None, name=None, email=None, age=None):
        self.id = id
        self.name = name
        self.email = email
        self.age = age
    
    def save(self):
        """Save the user to the database"""
        if self.id is None:
            # Create new user
            user_id = create_user(self.name, self.email, self.age)
            self.id = user_id
            return self.id
        else:
            # Update existing user
            update_user(self.id, self.name, self.email, self.age)
            return self.id
    
    def delete(self):
        """Delete the user from the database"""
        if self.id is None:
            raise ValueError("Cannot delete user without ID")
        delete_user(self.id)
    
    @staticmethod
    def all():
        """Get all users from the database"""
        rows = get_all_users()
        return [User(id=row['id'], name=row['name'], email=row['email'], age=row['age']) for row in rows]
    
    @staticmethod
    def find(user_id):
        """Find a user by ID"""
        row = get_user_by_id(user_id)
        if row:
            return User(id=row['id'], name=row['name'], email=row['email'], age=row['age'])
        return None
    
    def __str__(self):
        return f"User(id={self.id}, name='{self.name}', email='{self.email}', age={self.age})"

def create_sample_data():
    """Create some sample users for testing"""
    users = [
        User(name="John Doe", email="john@example.com", age=30),
        User(name="Jane Smith", email="jane@example.com", age=25),
        User(name="Bob Johnson", email="bob@example.com", age=35)
    ]
    
    for user in users:
        user.save()
    
    print("Sample data created successfully!")

def display_users():
    """Display all users in a formatted way"""
    users = User.all()
    if not users:
        print("No users found.")
        return
    
    print("\n--- Users ---")
    for user in users:
        print(f"ID: {user.id}, Name: {user.name}, Email: {user.email}, Age: {user.age}")