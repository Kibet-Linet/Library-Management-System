let books = [];

fetch("books.json")
    .then(response => response.json())
    .then(data => {
        books = data;
        displayBooks(books);
    });

function displayBooks(data) {
    const container = document.getElementById("bookContainer");

    container.innerHTML = "";

    data.forEach(book => {
        container.innerHTML += `
            <div class="book-card">
                <img src="${book.image}">
                <h3>${book.title}</h3>
                <p>Author: ${book.author}</p>
                <p>Genre: ${book.genre}</p>
                <button onclick="openBorrow(${book.id})">Borrow</button>
            </div>
        `;
    });
}

document.getElementById("filter").addEventListener("change", function() {
    const genre = this.value;

    displayBooks(
        genre === "all" ? books : books.filter(book => book.genre === genre)
    );
});

function openBorrow(id) {
    const book = books.find(book => book.id === id);

    document.getElementById("selectedBook").textContent = book.title;
    document.getElementById("borrowPopup").showModal();
}

document.getElementById("closePopup").onclick = function() {
    document.getElementById("borrowPopup").close();
};

const borrowDate = document.getElementById("borrowDate");
const returnDate = document.getElementById("returnDate");

borrowDate.onchange = function() {
    let date = new Date(this.value + "T00:00:00");
    date.setDate(date.getDate() + 14);
    returnDate.value = date.toISOString().split("T")[0];
};

document.getElementById("borrowForm").onsubmit = function(event) {
    event.preventDefault();
    alert("Borrow request submitted!");
    this.reset();
    document.getElementById("borrowPopup").close();
};
