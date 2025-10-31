# BookIt — Fixed (MongoDB + Docker) — Ready to run

## Quick start
1. Extract to a short path (e.g. C:\bookit_project_fixed)
2. Open PowerShell or terminal in the folder
3. Run:
   ```bash
   docker-compose up --build
   ```
4. Open http://localhost:3000 (frontend) and http://localhost:4000/api/experiences (API)

## Test API examples
List experiences:
```bash
curl http://localhost:4000/api/experiences
```
Get single experience:
```bash
curl http://localhost:4000/api/experiences/<id>
```
Create booking (example):
```bash
curl -X POST http://localhost:4000/api/bookings -H "Content-Type: application/json" -d '{"experienceId":"<id>","name":"John","email":"john@example.com","date":"2025-11-01"}'
```
List bookings:
```bash
curl http://localhost:4000/api/bookings
```

