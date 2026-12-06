#!/usr/bin/env python3
"""
Test script for SQLite Database Application
"""

import sys
import os

# Add the current directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from database import init_database, get_all_users, create_user, update_user, delete_user
from user import User

def test_database():
    """Test database operations"""
    print("Testing SQLite Database Application...")
    
    # Initialize database
    init_database()
    print("✓ Database initialized")
    
    # Test creating users
    user1_id = create_user("Alice Johnson", "alice@example.com", 28)
    user2_id = create_user("Bob Smith", "bob@example.com", 32)
    print(f"✓ Created users with IDs: {user1_id}, {user2_id}")
    
    # Test getting all users
    users = get_all_users()
    print(f"✓ Found {len(users)} users")
    
    # Test getting a specific user
    user = User.find(user1_id)
    print(f"✓ Retrieved user: {user}")
    
    # Test updating a user
    update_user(user1_id, name="Alice Updated", age=29)
    updated_user = User.find(user1_id)
    print(f"✓ Updated user: {updated_user}")
    
    # Test displaying all users through User class
    print("\n--- All Users ---")
    all_users = User.all()
    for u in all_users:
        print(u)
    
    # Test deleting a user
    delete_user(user2_id)
    remaining_users = get_all_users()
    print(f"✓ After deletion, {len(remaining_users)} users remain")
    
    print("\nAll tests passed successfully!")

if __name__ == "__main__":
    test_database()