# Week-3-Code-Challenge-flatandago
🎬 Flatdango

Flatdango is a mini web app where you can view movies, see their details, and buy tickets. It connects to a local JSON server to fetch and update movie data.

🚀 Features

See a list of all available movies.

Click a movie to view details (title, poster, runtime, showtime, description).

Shows how many tickets are still available.

Buy a ticket (number of available tickets goes down).

When no tickets remain, the movie is marked as Sold Out u faggot and the Buy button is disabled.

HTML → structure of the app.

CSS → styling (classes like .film-item, .sold-out).

JavaScript → handles events, DOM manipulation, and server communication.

JSON Server → acts as the backend API.

Fetch movie data from http://localhost:3000/films.

Display each movie title in a list.

Click on a title → show its details.

Tickets update each time you buy one:

If tickets are available → button shows "Buy Ticket".

If sold out → button shows "Sold Out u faggot" and is disabled.

Each purchase also updates the JSON server with a PATCH request.
▶️ Setup & Usage

Install JSON Server (if not installed):

npm install -g json-server


Run JSON server with your db.json:

json-server --watch db.json


Open index.html in the browser.