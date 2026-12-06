// DOM Elements
const usersList = document.getElementById('usersList');
const addUserForm = document.getElementById('addUserForm');
const updateUserForm = document.getElementById('updateUserForm');
const createSampleBtn = document.getElementById('createSampleBtn');
const deleteBtn = document.getElementById('deleteBtn');
const sampleMessage = document.getElementById('sampleMessage');

// API Base URL (relative to the backend)
const API_BASE_URL = '/api';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadUsers();
    
    // Add event listeners
    addUserForm.addEventListener('submit', handleAddUser);
    updateUserForm.addEventListener('submit', handleUpdateUser);
    createSampleBtn.addEventListener('click', createSampleData);
    deleteBtn.addEventListener('click', handleDeleteUser);
});

// Load all users from the database
function loadUsers() {
    showLoading();
    
    fetch(`${API_BASE_URL}/users`)
        .then(response => response.json())
        .then(data => {
            displayUsers(data);
        })
        .catch(error => {
            console.error('Error loading users:', error);
            usersList.innerHTML = '<p class="error">Failed to load users. Please try again later.</p>';
        });
}

// Display users in the UI
function displayUsers(users) {
    if (users.length === 0) {
        usersList.innerHTML = '<p>No users found in the database.</p>';
        return;
    }
    
    const usersHTML = users.map(user => `
        <div class="user-card">
            <h3>User #${user.id}</h3>
            <p><strong>Name:</strong> ${user.name}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Age:</strong> ${user.age}</p>
            <p><strong>Created At:</strong> ${formatDate(user.created_at)}</p>
        </div>
    `).join('');
    
    usersList.innerHTML = `<div class="users-container">${usersHTML}</div>`;
}

// Show loading state
function showLoading() {
    usersList.innerHTML = '<div class="loading"></div>';
}

// Format date for display
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Handle adding a new user
async function handleAddUser(event) {
    event.preventDefault();
    
    const formData = new FormData(addUserForm);
    const userData = {
        name: formData.get('name'),
        email: formData.get('email'),
        age: parseInt(formData.get('age'))
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        
        if (response.ok) {
            addUserForm.reset();
            loadUsers();
            alert('User added successfully!');
        } else {
            const error = await response.json();
            alert(`Error: ${error.message}`);
        }
    } catch (error) {
        console.error('Error adding user:', error);
        alert('Failed to add user. Please check the console for details.');
    }
}

// Handle updating a user
async function handleUpdateUser(event) {
    event.preventDefault();
    
    const userId = document.getElementById('deleteUserId').value;
    if (!userId) {
        alert('Please enter a user ID to update');
        return;
    }
    
    const formData = new FormData(updateUserForm);
    const userData = {};
    
    // Only include fields that have values
    if (formData.get('updateName')) userData.name = formData.get('updateName');
    if (formData.get('updateEmail')) userData.email = formData.get('updateEmail');
    if (formData.get('updateAge')) userData.age = parseInt(formData.get('updateAge'));
    
    try {
        const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });
        
        if (response.ok) {
            updateUserForm.reset();
            loadUsers();
            alert('User updated successfully!');
        } else {
            const error = await response.json();
            alert(`Error: ${error.message}`);
        }
    } catch (error) {
        console.error('Error updating user:', error);
        alert('Failed to update user. Please check the console for details.');
    }
}

// Handle deleting a user
async function handleDeleteUser() {
    const userId = document.getElementById('deleteUserId').value;
    
    if (!userId) {
        alert('Please enter a user ID to delete');
        return;
    }
    
    if (!confirm(`Are you sure you want to delete user #${userId}?`)) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadUsers();
            alert('User deleted successfully!');
        } else {
            const error = await response.json();
            alert(`Error: ${error.message}`);
        }
    } catch (error) {
        console.error('Error deleting user:', error);
        alert('Failed to delete user. Please check the console for details.');
    }
}

// Create sample data
async function createSampleData() {
    const sampleUsers = [
        { name: 'John Doe', email: 'john@example.com', age: 30 },
        { name: 'Jane Smith', email: 'jane@example.com', age: 25 },
        { name: 'Bob Johnson', email: 'bob@example.com', age: 35 }
    ];
    
    try {
        for (const user of sampleUsers) {
            await fetch(`${API_BASE_URL}/users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(user)
            });
        }
        
        loadUsers();
        sampleMessage.innerHTML = '<div class="message success">Sample data created successfully!</div>';
        setTimeout(() => {
            sampleMessage.innerHTML = '';
        }, 3000);
    } catch (error) {
        console.error('Error creating sample data:', error);
        sampleMessage.innerHTML = '<div class="message error">Failed to create sample data.</div>';
    }
}

// Function to get user by ID (for future use)
async function getUserById(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/users/${id}`);
        if (response.ok) {
            return await response.json();
        } else {
            throw new Error('User not found');
        }
    } catch (error) {
        console.error('Error fetching user:', error);
        return null;
    }
}