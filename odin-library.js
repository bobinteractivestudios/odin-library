const myLibrary = [];

function Book(title, author) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
}

function addBookToLibrary(title, author) {
    myLibrary.push(new Book(title, author));
}

addBookToLibrary('Pride and Prejudice', 'Jane Austen');
addBookToLibrary('The Passing of the Great Race', 'Madison Grant');
console.log(myLibrary);


/* display on page */

const container = document.querySelector('#library');

if (!container) {
    console.log('something is missing');
}

function addBookToPage(book) {
    const title = document.createElement("h2");
    title.innerText = book.title;
    const author = document.createElement('h5');
    author.innerText = 'by: ' + book.author;
    const div = document.createElement('div');
    div.appendChild(title);
    div.appendChild(author);

    // remove button

    const removeBtn = document.createElement('button')
    removeBtn.innerText = 'remove book';
    div.appendChild(removeBtn);
    div.dataset.id = book.id;
    removeBtn.addEventListener("click", () => {
        div.remove()
    })

    // read button

    // add div to the container
    container.appendChild(div);
}

for (const book of myLibrary) {
    addBookToPage(book);
}

/* modal */

const dialog = document.querySelector("dialog");
const showButton = document.querySelector("dialog + button");
const closeButton = document.querySelector("dialog button");

// "Show the dialog" button opens the dialog modally
showButton.addEventListener("click", () => {
  dialog.showModal();
});

// "Close" button closes the dialog
closeButton.addEventListener("click", () => {
  dialog.close();
});

// "Remove Book" removes a book 


/* form */

const form = document.getElementById('form');

form.addEventListener('submit', function (event) {
    // Prevent the page from reloading
    event.preventDefault();

    const formData = new FormData(form);

    const data = {
    title: formData.get('title'),
    author: formData.get('author'),
    }
    console.log('Submitted data:', data);

    // add the book

    addBookToPage( new Book(data.title, data.author));
    addBookToLibrary( new Book(data.title, data.author));
});