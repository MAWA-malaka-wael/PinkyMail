# PinkyMail 💌

A single-page email client built with Django and JavaScript, allowing users to send, receive, archive, and reply to emails — all without ever reloading the page. Built as part of Harvard's CS50 Web Programming with Python and JavaScript course.

## 🌟 Features

- **Compose Emails**: Send emails to one or more recipients with a subject and body
- **Inbox / Sent / Archive Views**: Browse emails organized into mailboxes
- **View Emails**: Click any email to read its full contents
- **Archive / Unarchive**: Move emails in and out of your archive with one click
- **Reply**: Reply to any email with the original subject and quoted content pre-filled
- **Dynamic Interface**: All actions happen instantly using JavaScript, without reloading the page
- **Custom Styling**: A clean, soft pink-themed responsive design

## 🛠️ Built With

- Python
- Django (backend, authentication, REST-style API endpoints)
- JavaScript (dynamic single-page interface)
- HTML/CSS

## 🚀 Getting Started

1. Clone the repository:

git clone https://github.com/MAWA-malaka-wael/PinkyMail.git

2. Navigate into the project folder and install dependencies:

pip install -r requirements.txt

3. Apply migrations:

python manage.py migrate

4. Run the development server:

python manage.py runserver

5. Open `http://127.0.0.1:8000/` in your browser, register a new account, and start emailing.

## 🌐 Live Demo

Check out the live deployed version here:
👉 https://malakwael18.pythonanywhere.com/

## 🔗 Explore the Live Site

- **Login / Register:** https://malakwael18.pythonanywhere.com/
- **Inbox:** available after logging in, from the navigation bar
- **Compose a new email:** click "Compose" after logging in
- **Sent / Archive:** switch views from the navigation bar
## ⚠️ Note for Testers

This is a demo project with a single registered account.
When composing an email, please send it to the same email address you logged in with,
so you can see it appear in your Sent and Inbox views. Sending to an email address that isn't registered in the system will result in an error, 
since this isn't connected to a real email server.

## 📚 What I Learned

Building this project strengthened my understanding of Django's authentication system,
building API-style views that return JSON,
and using JavaScript's fetch API to create a dynamic,
single-page experience. I also gained real-world deployment experience, 
debugging issues with static files, environment configuration, 
and server settings on a live host.

## 👩‍💻 About Me

Created by **Malak Abogazia** as part of my journey through CS50's Web Programming course,
transitioning from a background in graphic design into software development.
