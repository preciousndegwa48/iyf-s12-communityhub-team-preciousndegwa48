# CommunityHub - Bursary & Scholarship Hub

A full-stack community platform built with React, Express, and MongoDB.

## Team - EMINENCE LEAGUE - IYF Season 12
Precious Ndegwa (Lead), Purity Wanjiku, Clement Wahome, Milkias Zeresenay, Kelvin Kiarie, Victor Moses, Atem Kuir

## Live Demo
 HEAD
- Frontend:https://iyf-s12-communityhub-team-preciousn.vercel.app
- Frontend: http://iyf-s12-communityhub-team-preciousn.vercel.app
 63e87f95743e8f65b0f50674ae5dc12a3b614582
- API: https://iyf-s12-communityhub-team.onrender.com

## Idea
One website where Kenyan students find all bursaries & scholarships — deadline, eligibility, how to apply.

## Features
- Register/Login (JWT + bcrypt)
- Profiles (school / level / county / lookingFor)
- Create / Read / Update / Delete Bursary Posts
- Like, Comments
- Search / Filter by county / level, Deadline-soon sorting
- Responsive design

## Tech Stack
- Frontend: React, Vite, React Router
- Backend: Node.js, Express
- Database: MongoDB, Mongoose
- Authentication: JWT + bcrypt

## Getting Started
### Prerequisites
- Node.js 18+
- MongoDB Atlas account

### Installation
1. Clone: git clone https://github.com/preciousndegwa48/iyf-s12-communityhub-team-preciousndegwa48.git
2. Backend: cd backend && npm install
3. Frontend: cd .. && npm install
4. Env: cp backend/.env.example backend/.env + cp .env.example .env — fill with your values
5. Run: Terminal 1 - cd backend && npm run dev | Terminal 2 - npm run dev

## API Endpoints
### Auth
- POST /api/auth/register - Register user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user
### Posts (Bursaries)
- GET /api/posts - Get all posts (?search, ?county, ?level, ?sort=deadline)
- GET /api/posts/:id - Get single post
- POST /api/posts - Create post (auth required)
- PUT /api/posts/:id - Update post (auth required)
- DELETE /api/posts/:id - Delete post (auth required)
- POST /api/posts/:id/like - Like post (auth required)
### Comments
- GET /api/posts/:postId/comments - Get comments
- POST /api/posts/:postId/comments - Create comment (auth required)
### Users
- GET /api/users/me - Get my profile
- PUT /api/users/me - Update my profile
### Health
- GET /api/health - Health check

## Author
EMINENCE LEAGUE - IYF Weekend Academy Season 12
