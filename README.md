# StudentInfo - Student Information System

StudentInfo is a responsive frontend demonstration for managing students, academics, attendance, fees, documents, reports and student identity cards. It was created for internship task **WD-COL-002** for **Data Alcott Systems**.

## Objectives
- Provide a polished institutional student-management dashboard.
- Demonstrate complete frontend CRUD workflows using JavaScript and LocalStorage.
- Offer responsive, accessible navigation and light/dark themes.
- Produce useful CSV and printable reports.

## Features
- Dashboard statistics and Chart.js visualizations.
- Student listing, search, filters, sorting, pagination and CRUD.
- Four-step student registration.
- Academic records and subject grades.
- Subject-wise attendance and live percentages.
- Fee records, simulated payments and printable receipts.
- Validated PDF/JPG/PNG document uploads (maximum 5 MB).
- CSV exports and print/save-PDF report workflows.
- Printable student identity cards.

## Technologies
- HTML5, CSS3 and vanilla JavaScript
- Font Awesome
- Chart.js
- Browser LocalStorage

This is a frontend demonstration project, not a production security or records system. Authentication is simulated for demonstration only, and LocalStorage is not secure storage. Do not enter real passwords or sensitive documents.

## Folder Structure
```text
Student-Information-System/
├── index.html
├── login.html
├── register.html
├── css/
├── js/
├── assets/
├── README.md
└── .gitignore
```

## Run Locally
1. Download or clone the project.
2. Open `login.html` directly, or run `python -m http.server 8000` from the project folder.
3. Visit `http://localhost:8000/login.html`.

Using a local server is recommended for consistent browser storage and print/download behavior.

## Demo Account
- Email: `admin@studentinfo.demo`
- Password: `StudentInfo123!`

These are non-secret demonstration credentials. The account is not production authentication and should not be used for real sensitive data.

## Screenshots
Add screenshots here after running the project:
- `assets/images/dashboard.png`
- `assets/images/students.png`
- `assets/images/reports.png`

## Internship Task Details
- Project: Student Information System
- Application: StudentInfo
- Task ID: WD-COL-002
- Company: Data Alcott Systems
- Task link: [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/)

## GitHub Deployment
1. Initialize: `git init`
2. Add files: `git add .`
3. Commit: `git commit -m "Build Student Information System"`
4. Create a GitHub repository and add it as `origin`.
5. Push: `git branch -M main` and `git push -u origin main`
6. Enable GitHub Pages from repository **Settings > Pages**, select the `main` branch and root folder.

## Data Reset
Clear the `studentinfo_db` LocalStorage key in browser developer tools to regenerate the fictional demo dataset. Account and theme preferences use separate LocalStorage keys.
