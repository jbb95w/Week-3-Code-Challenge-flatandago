// Selecting DOM elements
const title = document.getElementById("title");
const poster = document.getElementById("poster");
const runtime = document.getElementById("runtime");
const showtime = document.getElementById("showtime");
const description = document.getElementById("description");
const availableTickets = document.getElementById("available-tickets");
const buyticketButton = document.getElementById("buy-ticket");
const filmList = document.getElementById("films");

//i fetch the films from my json server localhost:3000
fetch('http://localhost:3000/films')
    .then(res => res.json())
    .then(films => {
        films.forEach(film => {
            const li = document.createElement('li');
            li.textContent = film.title;
            li.classList.add('film-item');
            if (film.tickets_sold >= film.capacity) {
                li.classList.add('sold-out');
            }
            li.addEventListener('click', () => showFilmDetails(film));
            filmList.appendChild(li);
        });
        // Show first film by default
        if (films.length > 0) showFilmDetails(films[0]);
    });

// Function to display film details
function showFilmDetails(film) {
    title.textContent = film.title;
    poster.src = film.poster;
    poster.alt = film.title + " Poster";
    runtime.textContent = `${film.runtime} minutes`;
    showtime.textContent = film.showtime;
    description.textContent = film.description;
    // Calculate and display available tickets
    const ticketsAvailable = film.capacity - film.tickets_sold;
    availableTickets.textContent = ticketsAvailable > 0 ? ticketsAvailable : "Sold Out";
    buyticketButton.disabled = ticketsAvailable <= 0;
    buyticketButton.textContent = ticketsAvailable > 0 ? "Buy Ticket" : "No tickets available, oops!";

    // Remove previous click listeners to avoid multiple reocurring
    buyticketButton.onclick = () => {
        //   event.preventDefault();
        if (film.tickets_sold < film.capacity) {
            film.tickets_sold += 1;
            const remaining = film.capacity - film.tickets_sold;
            availableTickets.textContent = remaining > 0 ? remaining : "Sold Out";
            buyticketButton.disabled = remaining <= 0;
            buyticketButton.textContent = remaining > 0 ? "Buy Ticket" : "Sold Out oops";
            // Update the film list item's class if sold out
            const filmItems = document.querySelectorAll('.film-item');
            filmItems.forEach(li => {
                if (li.textContent === film.title) {
                    if (remaining <= 0) {
                        li.classList.add('sold-out');
                    }
                }
            });
            // Optionally, update server with PATCH request
            fetch(`http://localhost:3000/films/${film.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ tickets_sold: film.tickets_sold })
            });
        }
    };
}

