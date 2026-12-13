# Daniel Adebote — Personal Portfolio

A personal portfolio website built with Django to showcase my background, technical skills, software projects, and professional interests.

**Live Website:** https://danieladebote-portfolio.onrender.com

## About

I'm a Computer Science graduate and Full-Stack AI Engineer focused on building practical web and mobile applications, backend systems, and AI-powered solutions through API integration.

This portfolio provides an overview of my technical background, selected projects, certifications, and contact information.

## Features

- Responsive portfolio design.
- Professional introduction and technical skills.
- Selected software development projects.
- Education and certifications.
- Downloadable CV.
- Contact form with email delivery through the Brevo API.
- Django-based backend.

## Technologies

- **Backend:** Python, Django
- **Frontend:** HTML, CSS, JavaScript
- **Database:** SQLite
- **Email Integration:** Brevo API
- **Deployment:** Render
- **Version Control:** Git and GitHub

## Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/ADEBOTE-DANIEL/DANIELADEBOTE-PORTFOLIO.git
cd DANIELADEBOTE-PORTFOLIO
```

### 2. Create and activate a virtual environment

```bash
python -m venv .venv
```

Windows:

```bash
.venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root and configure the environment variables required by the Django settings, including:

```env
BREVO_API_KEY=your_brevo_api_key
BREVO_EMAIL=your_verified_sender_email
```

Keep your `.env` file private. Never upload API keys, passwords, or other credentials to GitHub.

### 5. Apply database migrations

```bash
python manage.py migrate
```

### 6. Start the development server

```bash
python manage.py runserver
```

Open the website at:

http://127.0.0.1:8000/

### 7. Create a superuser (optional)

```bash
python manage.py createsuperuser
```

## Contact

- **Email:** dannyadebote16@gmail.com
- **GitHub:** https://github.com/ADEBOTE-DANIEL
- **LinkedIn:** https://www.linkedin.com/in/daniel-adebote-4683093b2

---

© Daniel Adebote. All rights reserved.