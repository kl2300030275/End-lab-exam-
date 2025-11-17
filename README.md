# Car Rental Management System - Backend Docker Deployment

This workspace contains a minimal example backend for a Car Rental Management System (CRMS) and a Docker setup that demonstrates how to persist patient data (example data) using Docker volumes.

Files added:

- `index.js` — minimal Express backend with endpoints to create and list "patients" (example resource).
- `package.json` — Node.js manifest.
- `Dockerfile` — container image for the backend.
- `docker-compose.yml` — composes the backend service and a named volume (`crms_data`) mounted at `/app/data` so patient data persists across container restarts.
- `.dockerignore` — files excluded from the image build.
- `data/patients.json` — initial data file (empty array).

Important: this repo originally only had a README; I added a small runnable backend to meet the assignment requirement: "Backend must retain patient data using Docker volumes."

How it persists data

The backend writes patient records to `data/patients.json`. `docker-compose.yml` mounts a named Docker volume (`crms_data`) to `/app/data` inside the container. That means `patients.json` is stored in the volume and will survive container recreation.

Build and run (Windows PowerShell)

1. Build and run with docker-compose:

```powershell
docker compose up --build -d
```

2. Verify the service is running (should respond on port 3000):

```powershell
Invoke-WebRequest -Uri http://localhost:3000/ -UseBasicParsing
```

Test persistence

1. Create a patient:

```powershell
curl -X POST http://localhost:3000/patients -H "Content-Type: application/json" -d '{"name":"Alice"}'
```

2. List patients:

```powershell
curl http://localhost:3000/patients
```

3. Restart the container:

```powershell
docker compose restart
```

4. List patients again — the previously created patient should still be present because the JSON file is persisted in the Docker volume.

Pushing to GitHub and submitting

After you confirm the files are as you want locally, push to your GitHub repository and submit the GitHub URL using your course submission form.

Example commands to push (run these in PowerShell in the repo root):

```powershell
git add .
git commit -m "Add backend, Dockerfile, docker-compose with volume for persistent patient data"
git push origin main
```

Then submit your GitHub Backend URL (for example: `https://github.com/<your-user>/<your-repo>`) to the submission form: https://tinyurl.com/endsemsubmission

Notes and assumptions

- I created a minimal Node.js/Express backend since this repository didn't contain any backend code. If your actual backend uses a different stack (Python, Java, etc.), I can adapt the Dockerfile and compose file to that stack.
- The example stores data in `data/patients.json` so we can demonstrate volume persistence easily.
"# End-lab-exam-" 
