# ACM SecretaryHub
**AUF-ACM Chapter | Internal Secretary Management System**

A web-based hub built to streamline the administrative workload of the AUF-ACM Chapter secretary — from recording meeting minutes to issuing certificates and tracking member activity.

---

## Features

### Meeting Minutes
- Create, edit, and archive minutes for every general assembly, officer meeting, and committee session
- Structured templates (date, attendees, agenda items, action items, motions passed)
- Attendance tracking per meeting with export to PDF
- Search and filter across all past minutes

### Certificate Generation
- Generate certificates of participation, appreciation, and completion for chapter events
- Customizable templates with chapter branding
- Bulk generation from an attendance list
- Download as PDF or PNG, ready to send or print

### Member Registry
- Maintain a directory of all active members and officers
- Track membership status, roles, and term periods
- Import/export member lists via CSV

### Event Tracker
- Log all chapter events (seminars, workshops, socials, competitions)
- Link events to their corresponding minutes and certificates
- View upcoming and past events on a calendar

### Action Item & Task Board
- Auto-extract action items from meeting minutes
- Assign tasks to officers with due dates
- Mark items as done and keep a history of completed tasks

### Correspondence Log
- Record official communications sent or received by the chapter (emails, letters, announcements)
- Tag by type (internal, external, academic partner, national ACM)

### Reports & Summaries
- Generate semester and annual activity reports
- Attendance summaries per member across all events
- Officer contribution overview

---

## Tech Stack
> To be finalized during development planning.

| Layer | Planned |
|---|---|
| Frontend | React + Tailwind CSS |
| Backend | Node.js / Express or Django |
| Database | PostgreSQL |
| Auth | Google OAuth (AUF email) |
| Storage | Supabase / Firebase Storage |
| PDF Generation | pdf-lib or WeasyPrint |

---

## Getting Started

> Setup instructions will be added once the stack is finalized and the initial scaffold is committed.

```bash
# clone the repo
git clone https://github.com/yeruka-ui/ACM_SecretaryHub.git
cd ACM_SecretaryHub

# install dependencies (example)
npm install

# run dev server
npm run dev
```

---

## Project Structure
> Will be documented once the scaffold is in place.

---

## Contributing
This is an internal chapter project. If you are an AUF-ACM officer and want to contribute, coordinate with the current secretary or development lead before opening a pull request.

1. Branch off `main` using `feature/<short-description>`
2. Open a PR with a clear description of the change
3. At least one review required before merging

---

## License
For internal chapter use. Not licensed for public distribution.

---

*Maintained by the AUF-ACM Chapter Development Team.*
