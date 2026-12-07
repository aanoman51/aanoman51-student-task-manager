# 📝 TaskFlow – Student Task Manager

A simple, responsive web app that helps students organize their academic and daily tasks. Students can add tasks, set a priority, see all their tasks in one list, and mark tasks as completed.

Built with plain **HTML, CSS and JavaScript** — no frameworks, no installation.

![Desktop view](screenshots/desktop.png)

---

## ✨ Features

- **Add tasks** by typing a name and clicking **+ Add Task** (or pressing **Enter**)
- **Set priority** for each task: High, Medium or Low (shown as a colored badge)
- **Empty-input warning**: blank tasks are blocked and a warning message appears
- **Mark tasks as completed** with a checkbox (completed tasks are struck through)
- **Live progress counter**, for example "2 of 5 pending"
- **Responsive design**: works on desktop, tablet and mobile with no horizontal scrolling

## 🛠️ Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure (header, form, task list, footer) |
| CSS3 | Styling, Flexbox layout, media queries |
| JavaScript (ES6) | Adding tasks, input validation, marking tasks complete |

## 🚀 How to Run

1. Download or clone this repository:
   ```bash
   git clone https://github.com/<aanoman51>/student-task-manager.git
   ```
2. Open the project folder.
3. Double-click **`index.html`** to open it in any web browser (Chrome, Firefox, Edge).

No server, installation or internet connection is needed. (The Poppins font loads from Google Fonts when online; otherwise Arial is used.)

## 📁 Project Structure

```
student-task-manager/
├── index.html        # Page structure
├── style.css         # Styling and responsive layout
├── script.js         # Interactive features
├── README.md         # Project documentation
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## 📱 Mobile View

<img src="screenshots/mobile.png" alt="Mobile view" width="280">

## 🧪 Development Stages

| Lab | Stage | What was added |
| --- | --- | --- |
| 1 | Requirements & Design | Purpose, functional requirements, architecture diagram, interface sketches |
| 2 | HTML & CSS | Static styled page with input area and example tasks |
| 3 | Responsive Design | Flexbox layout and media queries for mobile |
| 4 | JavaScript | Add tasks, empty-input warning, mark as completed |
| 5 | GitHub & Documentation | Repository, commit history and this README |

## 🔮 Future Improvements

- Save tasks with `localStorage` so they stay after a page refresh
- Delete and edit tasks
- Add due dates and filter by status

## 👥 Contributors

| ABULLAH AL NOMAN | 221-15-5856 |
| Md. Monadil rashid | 222-15-6124 | 


---

*Developed as a lab project for [CSE316 & Software Project III].*
