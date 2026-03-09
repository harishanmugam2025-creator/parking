# System Architecture

## System Architecture

The application uses a scalable modular monolithic architecture designed to be easily decoupled into microservices in the future.

### Components

1. **Frontend (Mobile):** React Native (Expo) app for iOS and Android.
2. **Frontend (Admin Web):** Next.js/React based admin dashboard (planned).
3. **Backend API:** Node.js Express server handling business logic.
4. **Database:** PostgreSQL for relational data and transactions.
5. **Cache:** Redis for sessions and fast-access data (e.g., live availability).
6. **Maps Service:** OpenStreetMap with MapLibre rendering.
7. **Payment Gateway:** Razorpay / Stripe integration.

## Data Flow

- Mobile app sends REST API requests to Backend.
- Backend validates JWT, runs business logic, and interacts with PostgreSQL (Supabase) and Redis.
- Responses are formatted and sent back to Mobile.
- Real-time notifications pushed via Firebase Cloud Messaging.

## Mobile Architecture

Clean Architecture principles inside React Native:

- `components/`: Reusable primitive UI components.
- `screens/`: Assembled pages/views.
- `navigation/`: React Navigation stack and tab routers.
- `services/`: API calls and external integrations.
- `store/`: Redux/Zustand state management.

## Backend Architecture

Standard controller-service-repository pattern:

- `routes/`: Express route definitions.
- `controllers/`: HTTP request/response handling.
- `services/`: Core business logic.
- `models/`: Data layer / ORM entities.
- `middleware/`: Auth, validation, logging.

## Database Design

Relational schema using PostgreSQL. See `DATABASE.md` for full schema details.
