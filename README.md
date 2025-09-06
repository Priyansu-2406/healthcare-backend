# Healthcare Backend (Node.js + Express + MongoDB)

This implementation strictly follows the given assignment's endpoints and behavior, replacing Django/PostgreSQL with Node.js/Express and MongoDB (Mongoose). JWT authentication is used.

## Tech
- Node.js, Express
- MongoDB with Mongoose
- JWT (`jsonwebtoken`), password hashing (`bcryptjs`)
- Validation (`express-validator`)
- Env config (`dotenv`)
- Logging (`morgan`)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and adjust values:
   ```bash
   PORT=4000
   MONGO_URI=mongodb://localhost:27017/healthcare_db
   JWT_SECRET=replace_with_long_random_string
   ```
3. Start the server:
   ```bash
   npm run dev
   ```

## API Endpoints (exactly as specified)

### Authentication
- **POST** `/api/auth/register` – body: `{ name, email, password }`
- **POST** `/api/auth/login` – body: `{ email, password }` → `{ token }`

### Patients (Authenticated)
- **POST** `/api/patients/` – create patient (owned by the authenticated user)
- **GET** `/api/patients/` – list patients created by the authenticated user
- **GET** `/api/patients/:id` – get one (owner only)
- **PUT** `/api/patients/:id` – update (owner only)
- **DELETE** `/api/patients/:id` – delete (owner only)

### Doctors (Authenticated)
- **POST** `/api/doctors/` – create doctor
- **GET** `/api/doctors/` – list all doctors
- **GET** `/api/doctors/:id` – get one
- **PUT** `/api/doctors/:id` – update
- **DELETE** `/api/doctors/:id` – delete

### Patient–Doctor Mappings (Authenticated)
- **POST** `/api/mappings/` – body: `{ patientId, doctorId }` – Assign a doctor to a patient (only for your own patients)
- **GET** `/api/mappings/` – all mappings (populated patient & doctor)
- **GET** `/api/mappings/:patient_id` – all doctors for a specific patient (if you own the patient)
- **DELETE** `/api/mappings/:id` – remove a mapping (if you own the patient)

#### Auth header
Use:
```
Authorization: Bearer <JWT>
```

## Notes
- Patient ownership is enforced so only the creator can view/modify their patients or mappings that involve their patients.
- Responses include basic error handling and validation errors in a consistent JSON structure.
