# Sweet Shop Backend API

## Setup Instructions

1. Install Python 3.8 or higher
2. Create a virtual environment:
   \`\`\`bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   \`\`\`

3. Install dependencies:
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

4. Run the server:
   \`\`\`bash
   python main.py
   \`\`\`

   Or with uvicorn directly:
   \`\`\`bash
   uvicorn main:app --reload --port 8000
   \`\`\`

5. Access the API:
   - API: http://localhost:8000
   - Interactive docs: http://localhost:8000/docs
   - Alternative docs: http://localhost:8000/redoc

## Environment Variables

Create a `.env` file (optional):
\`\`\`
SECRET_KEY=your-super-secret-key-here
\`\`\`

## Default Users

After first run, you can create an admin user by:
1. Register a user through the API
2. Manually update the database to set `is_admin=1` for that user

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user

### Sweets (Protected)
- POST `/api/sweets` - Create sweet
- GET `/api/sweets` - List all sweets
- GET `/api/sweets/search` - Search sweets
- PUT `/api/sweets/{id}` - Update sweet
- DELETE `/api/sweets/{id}` - Delete sweet (Admin only)

### Inventory (Protected)
- POST `/api/sweets/{id}/purchase` - Purchase sweet
- POST `/api/sweets/{id}/restock` - Restock sweet (Admin only)
