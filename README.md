# TaskFlow – Task Management Dashboard

## About
TaskFlow is a responsive task management dashboard developed using HTML5, Tailwind CSS, JavaScript, and TypeScript. It allows users to create, manage, search, filter, and organize tasks efficiently.

## Technologies Used
- HTML5
- Tailwind CSS
- JavaScript (ES6+)
- TypeScript
- LocalStorage
- Git and GitHub

## Features
- Add new tasks with title, description, due date, priority, and status.
- Edit existing tasks.
- Delete tasks.
- Change task status between Pending, In Progress, and Completed.
- Search tasks by title.
- Filter tasks by status and priority.
- Sort tasks by due date and recently added.
- Display dashboard statistics.
- Validate task information before saving.
- Store tasks in LocalStorage so data persists after refreshing the browser.
- Responsive design for desktop, tablet, and mobile screens.

## Project Folder Structure

```text
TASKFLOW/
│
├── index.html
├── src/
│   ├── js/
│   │   ├── app.js
│   │   └── taskLogic.js
│   │
│   └── ts/
│       └── taskLogic.ts
│
├── screenshots/
│
└── README.md
```

## How to Run

1. Clone or download the project repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.
6. The TaskFlow dashboard will open in your browser.

## Git Branching Strategy

The project follows a feature-based Git branching workflow.

| Branch                   | Purpose                                         |
|---                       |---                                              |
| main                     | Final stable version                            |
| develop                  | Development and integration                     |
| feature/layout           | Dashboard UI and responsive layout              |
| feature/task-crud        | Task creation, editing, and deletion            |
| feature/typescript-logic | TypeScript implementation                       |
| feature/storage-filters  | LocalStorage, searching, filtering, and sorting |

### Git Workflow

1. Create separate feature branches for individual modules.
2. Implement and commit changes in the respective feature branches.
3. Merge completed feature branches into `develop`.
4. Test the integrated application on `develop`.
5. Merge the final `develop` branch into `main`.
6. Push all required branches to GitHub.

## Screenshots

Add screenshots of the completed application in the `screenshots` folder.

### Dashboard
![TaskFlow Dashboard](./screenshots/dashboard.png)

### Task Management
![Task Management](screenshots/task-management.png)

### Responsive Layout
![Responsive Layout](screenshots/responsive-view.png)