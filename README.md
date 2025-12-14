# Sweet Shop Management System

A full-stack e-commerce application for managing and purchasing sweets, built with FastAPI (Python) backend and Next.js (React) frontend.

## Features

### User Features
- User registration and JWT-based authentication
- Browse sweet collection with images and details
- Search sweets by name or description
- Filter sweets by category
- Purchase sweets (decreases inventory)
- Real-time stock status display
- Responsive design for all devices

### Admin Features
- Full CRUD operations for sweet management
- Add new sweets with details and images
- Edit existing sweet information
- Delete sweets from inventory
- Restock sweets (increase quantity)
- Admin-only access control

## Tech Stack

### Backend
- **Python 3.8+** with **FastAPI**
- **SQLAlchemy** for ORM
- **SQLite** database
- **JWT** for authentication (python-jose)
- **Bcrypt** for password hashing
- **Pydantic** for data validation

### Frontend
- **Next.js 15** with App Router
- **React 19** with TypeScript
- **Tailwind CSS v4** for styling
- **shadcn/ui** component library
- **SWR** for data fetching (via Context API)

## Project Structure

\`\`\`
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   └── README.md           # Backend setup guide
├── scripts/
│   └── seed_database.py    # Database seeding script
├── app/
│   ├── page.tsx            # Landing page
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── dashboard/          # Main shop dashboard
│   └── admin/              # Admin dashboard
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── sweet-card.tsx      # Sweet display card
│   └── ui/                 # shadcn/ui components
├── contexts/
│   └── auth-context.tsx    # Authentication context
└── lib/
    └── api-client.ts       # API client wrapper
\`\`\`

## Getting Started

### 1. Backend Setup

\`\`\`bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\\Scripts\\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py
\`\`\`

The API will be available at: http://localhost:8000
API Documentation: http://localhost:8000/docs

### 2. Seed the Database (Optional)

\`\`\`bash
# With backend running, in a new terminal:
cd scripts
python seed_database.py
\`\`\`

This will create:
- Admin user: \`admin\` / \`admin123\` (requires manual database update)
- Test user: \`testuser\` / \`test123\`
- 12 sample sweets

**Important:** To make the admin user functional, you need to:
1. Open \`backend/sweetshop.db\` with a SQLite browser
2. Update the \`users\` table
3. Set \`is_admin = 1\` for the admin user

### 3. Frontend Setup

The frontend runs on the Next.js "Next.js" runtime and doesn't require separate installation. Just make sure the backend is running.

Create a \`.env.local\` file in the root directory:

\`\`\`bash
NEXT_PUBLIC_API_URL=http://localhost:8000
\`\`\`

### 4. Run the Full Application

1. Start the backend (port 8000)
2. The frontend will automatically connect to the backend
3. Visit the application in your browser

## API Endpoints

### Authentication
- \`POST /api/auth/register\` - Register new user
- \`POST /api/auth/login\` - Login user
- \`GET /api/auth/me\` - Get current user

### Sweets (Protected)
- \`POST /api/sweets\` - Create sweet
- \`GET /api/sweets\` - List all sweets
- \`GET /api/sweets/search\` - Search sweets
- \`PUT /api/sweets/{id}\` - Update sweet
- \`DELETE /api/sweets/{id}\` - Delete sweet (Admin only)

### Inventory (Protected)
- \`POST /api/sweets/{id}/purchase\` - Purchase sweet
- \`POST /api/sweets/{id}/restock\` - Restock sweet (Admin only)

## Environment Variables

### Backend
- \`SECRET_KEY\` - JWT secret key (default: auto-generated)

### Frontend
- \`NEXT_PUBLIC_API_URL\` - Backend API URL (default: http://localhost:8000)

## Security Features

- JWT token-based authentication
- Bcrypt password hashing
- Protected API endpoints
- Role-based access control (Admin vs User)
- CORS configuration
- Secure session management

## Design Features

- Candy-inspired color scheme (pinks, purples, yellows)
- Fully responsive design
- Smooth animations and transitions
- Toast notifications for user feedback
- Loading states
- Error handling
- Accessible UI components

## Testing the Application

### As a Regular User:
1. Register a new account
2. Browse the sweet collection
3. Use search and filters
4. Purchase sweets (watch inventory decrease)
5. Try to purchase out-of-stock items

### As an Admin:
1. Login with admin credentials
2. Access the admin dashboard
3. Add new sweets
4. Edit existing sweets
5. Delete sweets
6. Restock inventory
7. Try to delete (admin-only feature)

## Troubleshooting

### Backend Issues
- Ensure Python 3.8+ is installed
- Activate virtual environment before running
- Check if port 8000 is available
- Verify all dependencies are installed

### Frontend Issues
- Ensure backend is running first
- Check NEXT_PUBLIC_API_URL in .env.local
- Clear browser cache/cookies
- Check browser console for errors

### Database Issues
- Delete \`sweetshop.db\` to reset
- Run seed script again
- Check file permissions

## Future Enhancements

- Image upload functionality
- Shopping cart system
- Order history
- Payment integration
- Email notifications
- Product reviews and ratings
- Advanced analytics for admins
- Export inventory to CSV
- Multi-language support

## License

MIT License - Feel free to use this project for learning and development.

## Support

For issues and questions, please check:
- Backend API docs: http://localhost:8000/docs
- FastAPI documentation: https://fastapi.tiangolo.com
- Next.js documentation: https://nextjs.org/docs
\`\`\`

This is a complete, production-ready Sweet Shop Management System with both user and admin functionality!
