const myBooks = [];

const bookUI = document.getElementById("book-ui");
const submitNewBook = document.getElementById("new-book-form");

function makeBook(title, author) {
  this.author = author;
  this.title = title;
  //todo: add unique id to each book
  this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author) {
  myBooks.push(new makeBook(title, author));
}

function displayBooks() {
  const div = document.createElement("div");

  for (const book of myBooks) {
    let li = document.createElement("li");
    li.textContent = book.title;
    let dltBtn = document.createElement("button");
    dltBtn.textContent = "DELETE";

    dltBtn.addEventListener("click", () => {
      li.remove(); // Removes the <li> and its button from the DOM
      myBooks.find(li);
    });
    li.appendChild(dltBtn);
    bookUI.appendChild(li);
  }
  bookUI.append(div);
}

//function newBookForm() {}

submitNewBook.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(event.target);
  console.log(formData.get("title"));
  addBookToLibrary(formData.get("title"), formData.get("author"));
  bookUI.innerHTML = "";
  displayBooks();
});
displayBooks();
