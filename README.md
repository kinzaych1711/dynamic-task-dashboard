\# Dynamic Task Dashboard



A web-based task management dashboard developed using FastAPI, SQLite, HTML, CSS, and JavaScript.



\## Features



\- Create new tasks

\- View all tasks

\- Update existing tasks

\- Delete tasks

\- Manage task status

\- Store task data in SQLite database

\- Interactive and responsive frontend

\- RESTful API integration



\## Technologies Used



\- Python

\- FastAPI

\- SQLite

\- Pydantic

\- HTML5

\- CSS3

\- JavaScript

\- Uvicorn



\## Project Structure



```text

Dynamic-Task-Dashboard/

│

├── backend/

│   ├── main.py

│   ├── database.py

│   └── models.py

│

├── frontend/

│   ├── index.html

│   ├── style.css

│   └── script.js

│

└── .gitignore

```



\## Installation and Setup



1\. Clone the repository:



```bash

git clone https://github.com/kinzaych1711/dynamic-task-dashboard.git

```



2\. Open the project directory:



```bash

cd dynamic-task-dashboard

```



3\. Install dependencies:



```bash

pip install fastapi uvicorn pydantic

```



4\. Run the backend server:



```bash

uvicorn backend.main:app --reload

```



5\. Open the API documentation:



```text

http://127.0.0.1:8000/docs

```



Open `frontend/index.html` using VS Code Live Server to access the dashboard.



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/tasks` | Retrieve all tasks |

| POST | `/tasks` | Create a task |

| PUT | `/tasks/{task\_id}` | Update a task |

| DELETE | `/tasks/{task\_id}` | Delete a task |



\## Developer



\*\*Kinza Ramzan\*\*  

BS Computer Science Student



\## Repository



https://github.com/kinzaych1711/dynamic-task-dashboard

