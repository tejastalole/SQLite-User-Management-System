
from flask import Flask, render_template, jsonify, request
from database import init_database
from user import User

app = Flask(
    __name__,
    template_folder="frontend",
    static_folder="frontend"
)

# Initialize database
init_database()


@app.route('/')
def index():
    return render_template('index.html')


# GET all users
@app.route('/api/users', methods=['GET'])
def get_users():
    try:
        users = User.all()
        return jsonify([
            {
                'id': user.id,
                'name': user.name,
                'email': user.email,
                'age': user.age
            }
            for user in users
        ])
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# CREATE user
@app.route('/api/users', methods=['POST'])
def create_user():
    try:
        data = request.get_json()

        if not data:
            return jsonify({'error': 'Invalid JSON data'}), 400

        user = User(
            name=data['name'],
            email=data['email'],
            age=data.get('age')
        )

        user.save()

        return jsonify({
            'message': 'User created successfully',
            'id': user.id
        }), 201

    except KeyError as e:
        return jsonify({'error': f'Missing field: {e}'}), 400
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# GET user by ID
@app.route('/api/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = User.find(user_id)

    if not user:
        return jsonify({'error': 'User not found'}), 404

    return jsonify({
        'id': user.id,
        'name': user.name,
        'email': user.email,
        'age': user.age
    })


# UPDATE user
@app.route('/api/users/<int:user_id>', methods=['PUT'])
def update_user(user_id):
    try:
        user = User.find(user_id)

        if not user:
            return jsonify({'error': 'User not found'}), 404

        data = request.get_json() or {}

        if 'name' in data:
            user.name = data['name']

        if 'email' in data:
            user.email = data['email']

        if 'age' in data:
            user.age = data['age']

        user.save()

        return jsonify({'message': 'User updated successfully'})

    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# DELETE user
@app.route('/api/users/<int:user_id>', methods=['DELETE'])
def delete_user(user_id):
    try:
        user = User.find(user_id)

        if not user:
            return jsonify({'error': 'User not found'}), 404

        user.delete()

        return jsonify({'message': 'User deleted successfully'})

    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True)
