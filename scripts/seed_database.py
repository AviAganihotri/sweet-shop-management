"""
Seed database with sample sweets data
Run this script after starting the FastAPI server
"""

import requests
import json

API_BASE = "http://localhost:8000"

# Sample sweets data
sweets_data = [
    {
        "name": "Chocolate Truffle",
        "category": "Chocolate",
        "price": 12.99,
        "quantity": 50,
        "description": "Premium dark chocolate truffles with a smooth ganache center"
    },
    {
        "name": "Strawberry Lollipop",
        "category": "Candy",
        "price": 2.49,
        "quantity": 200,
        "description": "Classic strawberry-flavored lollipops, perfect for kids"
    },
    {
        "name": "Gummy Bears",
        "category": "Gummy",
        "price": 5.99,
        "quantity": 150,
        "description": "Assorted fruit-flavored gummy bears in various colors"
    },
    {
        "name": "Mint Chocolate Bar",
        "category": "Chocolate",
        "price": 8.99,
        "quantity": 75,
        "description": "Refreshing mint cream between layers of rich dark chocolate"
    },
    {
        "name": "Sour Worms",
        "category": "Gummy",
        "price": 6.49,
        "quantity": 100,
        "description": "Tangy and sweet gummy worms that pack a sour punch"
    },
    {
        "name": "Caramel Chews",
        "category": "Candy",
        "price": 7.99,
        "quantity": 80,
        "description": "Soft and chewy caramel candies with a hint of sea salt"
    },
    {
        "name": "White Chocolate Raspberry",
        "category": "Chocolate",
        "price": 14.99,
        "quantity": 40,
        "description": "Luxurious white chocolate infused with real raspberry pieces"
    },
    {
        "name": "Cola Bottles",
        "category": "Gummy",
        "price": 4.99,
        "quantity": 120,
        "description": "Cola-flavored gummy candies shaped like miniature bottles"
    },
    {
        "name": "Peppermint Bark",
        "category": "Chocolate",
        "price": 11.99,
        "quantity": 60,
        "description": "Layers of dark and white chocolate topped with crushed peppermint"
    },
    {
        "name": "Rainbow Taffy",
        "category": "Candy",
        "price": 5.49,
        "quantity": 90,
        "description": "Colorful salt water taffy in assorted fruity flavors"
    },
    {
        "name": "Peach Rings",
        "category": "Gummy",
        "price": 6.99,
        "quantity": 110,
        "description": "Sweet and tangy peach-flavored gummy rings dusted with sugar"
    },
    {
        "name": "Milk Chocolate Almond",
        "category": "Chocolate",
        "price": 9.99,
        "quantity": 70,
        "description": "Creamy milk chocolate with whole roasted almonds"
    }
]

def create_admin_user():
    """Create an admin user"""
    print("\n=== Creating Admin User ===")
    register_data = {
        "email": "admin@sweetshop.com",
        "username": "admin",
        "password": "admin123"
    }
    
    try:
        response = requests.post(f"{API_BASE}/api/auth/register", json=register_data)
        if response.status_code == 200:
            data = response.json()
            print(f"✓ Admin user created: {data['user']['username']}")
            print("⚠ IMPORTANT: You need to manually update the database to set is_admin=1 for this user")
            print("  Using SQLite browser or similar tool, update the 'users' table")
            return data["access_token"]
        else:
            print(f"✗ Failed to create admin: {response.json()}")
            return None
    except Exception as e:
        print(f"✗ Error creating admin: {e}")
        return None

def create_regular_user():
    """Create a regular test user"""
    print("\n=== Creating Test User ===")
    register_data = {
        "email": "test@example.com",
        "username": "testuser",
        "password": "test123"
    }
    
    try:
        response = requests.post(f"{API_BASE}/api/auth/register", json=register_data)
        if response.status_code == 200:
            data = response.json()
            print(f"✓ Test user created: {data['user']['username']}")
            return data["access_token"]
        else:
            print(f"✗ Failed to create user: {response.json()}")
            return None
    except Exception as e:
        print(f"✗ Error creating user: {e}")
        return None

def seed_sweets(token):
    """Seed the database with sample sweets"""
    if not token:
        print("✗ No authentication token available")
        return
    
    print("\n=== Seeding Sweets ===")
    headers = {"Authorization": f"Bearer {token}"}
    
    success_count = 0
    for sweet in sweets_data:
        try:
            response = requests.post(f"{API_BASE}/api/sweets", json=sweet, headers=headers)
            if response.status_code == 200:
                print(f"✓ Added: {sweet['name']}")
                success_count += 1
            else:
                print(f"✗ Failed to add {sweet['name']}: {response.json()}")
        except Exception as e:
            print(f"✗ Error adding {sweet['name']}: {e}")
    
    print(f"\n✓ Successfully added {success_count}/{len(sweets_data)} sweets")

def main():
    print("=" * 50)
    print("Sweet Shop Database Seeder")
    print("=" * 50)
    print("\nMake sure the FastAPI server is running on http://localhost:8000")
    input("Press Enter to continue...")
    
    # Create users
    admin_token = create_admin_user()
    user_token = create_regular_user()
    
    # Use admin token if available, otherwise use regular user token
    token = admin_token or user_token
    
    if token:
        seed_sweets(token)
        print("\n" + "=" * 50)
        print("Database seeding completed!")
        print("=" * 50)
        print("\n📝 Default Credentials:")
        print("  Admin: admin / admin123 (after setting is_admin=1)")
        print("  User:  testuser / test123")
    else:
        print("\n✗ Failed to seed database - no authentication token")

if __name__ == "__main__":
    main()
