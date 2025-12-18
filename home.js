db.createCollection("books");

db.createCollection("authors");

db.createCollection("members");

db.createCollection("orders");

db.books.insertOne({
  authors: "Agatha Crtistie",
  title: "Ten Little Niggers",
  year: 1939,
  genre: "detective, mystic, psychologie, crime",
  quantity: 47,
});
db.books.insertOne({
  authors: "Arthur Ignatius Conan Doyle",
  title: "A Study in Scarlet",
  year: 1887,
  genres: "detective, mystery, crim",
  quantity: 67,
});
db.books.insertOne({
  authors: "Jules Verne",
  title: "The Mysterious Island",
  year: 1874,
  genres: "adventure, robinsonade",
  quantity: 31,
});
db.books.insertOne({
  authors: "Jack London",
  title: "White Fang",
  year: 1906,
  genres: "adventure, survival, naturalism",
  quantity: 29,
});

db.books.insertOne({
  authors: "Mark Twain",
  title: "The Prince and the Pauper",
  year: 1881,
  genres: "historical, adventure, childrens literature",
  quantity: 33,
});
books.insertOne({
  authors: "Vladimir Bragin",
  title: "The Land of the Thinkers",
  year: 1963,
  genres: "science, adventure, childrens literature",
  quantity: 10,
});

db.books.insertOne({
  authors: "Miguel de Cervantes Saavedra",
  title: "Don Quihote",
  year: 1605,
  genres: "novel, satire, adventure, classic",
  quantity: 40,
});

db.books.insertOne({
  authors: "Arthur Ignatius Conan Doyle",
  title: "The Lost World",
  year: 1912,
  genres: "dinosaur, adventure, science, exploration",
  quantity: 25,
});

db.books.insertOne({
  authors: "Jane Austen",
  title: "Pride and Prejudice",
  year: 1813,
  genres: "romance, classic, social commentary",
  quantity: 33,
});

db.books.insertOne({
  authors: "Lao She",
  title: "Cat ountry",
  year: 1933,
  genres: "dystopian satire, science fiction",
  quantity: 13,
});

db.books.insertOne({
  authors: "Charles Dickens",
  title: "Oliver Twist; or, the  Parish Boy's Progress",
  year: 1839,
  genres: "classic, crime, social novel, bildungsroman",
  quantity: 20,
});
db.authors.insertMany([
  {
    Artname: "hur Ignatius Conan Doyle",
    date_of_birth: 1859,
    genre: "detectiv",
  },
]);
db.authors.insertMany([
  { name: "Agatha Cristie", date_of_birth: 1890, genre: "detectiv, crime" },
  {
    name: "Jack London",
    date_of_birth: 1876,
    genre: "adventure, naturalism, survival",
  },
  {
    name: "Jules Verne",
    date_of_birth: 1828,
    genre: "nautical, adventure, science",
  },
  {
    Artname: "Vladimir Bragin",
    date_of_birth: 1930,
    genre: "childrens science, adventure",
  },
]);
db.authors.insertOne({
  name: "Lao She",
  date_of_birth: 1899,
  genre: "satire, social commentary",
});

db.authors.insertOne({
  name: "Jane Austin",
  date_of_birth: 1775,
  genre: ["romance", "classic", "novel"],
});

db.authors.insertOne({
  name: "Charles Dickens",
  date_of_birth: 1812,
  genre: ["social", "novel", "classic", "victorian"],
});

db.authors.insertMany([
  {
    name: "Miguel de Cervantes Saavedra",
    date_of_birth: 1547,
    genre: ["novel", "satire", "classic"],
  },
  {
    name: "Mark Twin",
    date_of_birth: 1835,
    genre: ["humor", "satire", "classic", "adventure"],
  },
]);
db.members.insertOne({
  name: "Zorro",
  age: 30,
  member_with: 9 + " september " + 20025,
});
db.members.insertMany([
  { name: "James", age: 28, member_with: 10 + " january " + 20025 },
  { name: "Mary", age: 25, member_with: 11 + " june " + 20025 },
  { name: "John", age: 32, member_with: 12 + " december " + 20025 },
  { name: "Jane", age: 27, member_with: 13 + " march " + 20025 },
  { name: "Bob", age: 31, member_with: 14 + " february " + 20025 },
  { name: "Alice", age: 29, member_with: 15 + " may " + 20025 },
  { name: "Charlie", age: 33, member_with: 16 + " april " + 20025 },
]);
db.members.insertMany([
  { name: "Max", age: 18, member_with: 17 + " july " + 20025 },
  { name: "Eva", age: 20, member_with: 18 + " august " + 20025 },
  { name: "Liam", age: 22, member_with: 19 + " september " + 20025 },
  { name: "Olivia", age: 24, member_with: 20 + " october " + 20025 },
  { name: "Noah", age: 26, member_with: 21 + " november " + 20025 },
  { name: "Emma", age: 28, member_with: 22 + " december " + 20025 },
  { name: "William", age: 30, member_with: 23 + " january " + 20026 },
  { name: "Ava", age: 32, member_with: 24 + " february " + 20026 },
  { name: "James", age: 34, member_with: 25 + " march " + 20026 },
  { name: "Sophia", age: 36, member_with: 26 + " april " + 20026 },
  { name: "Benjamin", age: 38, member_with: 27 + " may " + 20026 },
  { name: "Isabella", age: 40, member_with: 28 + " june " + 20026 },
  { name: "Lucas", age: 42, member_with: 29 + " july " + 20026 },
  { name: "Mia", age: 44, member_with: 30 + " august " + 20026 },
  { name: "Ethan", age: 46, member_with: 31 + " september " + 20026 },
  { name: "Charlotte", age: 48, member_with: 32 + " october " + 20026 },
]);

///  buy function

function buyBook(name, bookTitle, quantity) {
  const user = db.members.findOne({ name: name });
  if (!user) {
    return console.log("you are not a member");
  }

  const book = db.books.findOne({ title: bookTitle });
  if (!book) {
    return console.log("book not found");
  }

  if (!quantity) {
    return console.log("quantity not found");
  }

  if (book.quantity - quantity < 0) {
    return console.log(
      "It is impossible to buy that many books, we only have " + book.quantity
    );
  }

  book.quantity -= quantity;

  db.orders.insertOne({
    name: name,
    book: bookTitle,
    quantity: quantity,
    date: new Date().toLocaleDateString("uz-UZ"),
  });

  db.books.updateOne(
    { title: bookTitle },
    { $set: { quantity: book.quantity } }
  );
  return console.log("enjoy reading " + bookTitle);
}
console.log(buyBook("Zorro", "The Prince and the Pauper", 1));
console.log(buyBook("Zorro", "Ten Little Niggers", 1));
console.log(buyBook("Alice", "The Mysterious Island", 2));
console.log(buyBook("Eva", "White Fang", 5));
console.log(buyBook("John", "The Land of the Thinkers", 2));
console.log(buyBook("Liam", "A Study in Scarlet", 9));
console.log(buyBook("Noah", "Pride and Prejudice", 15));
console.log(buyBook("Olivia", "The Land of the Thinkers", 3));
console.log(buyBook("William", "Pride and Prejudice", 2));
console.log(buyBook("Ava", "Oliver Twist; or, the  Parish Boy's Progress", 10));
console.log(buyBook("James", "White Fang", 2));
console.log(buyBook("Sophia", "White Fang", 2));
console.log(
  buyBook("Benjamin", "Oliver Twist; or, the  Parish Boy's Progress", 7)
);
console.log(
  buyBook("Isabella", "Oliver Twist; or, the  Parish Boy's Progress", 3)
);
console.log(buyBook("Lucas", "Cat ountry", 1));
console.log(buyBook("Mia", "Cat ountry", 10));
console.log(buyBook("Ethan", "The Lost World", 10));
console.log(buyBook("Charlotte", "The Lost World", 5));
console.log(buyBook("Zorro", "White Fang", 1));
console.log(buyBook("Alice", "A Study in Scarlet", 10));

/// USTOZ SHUNI HAM ISHLATIB QO"YING KITOBLARNI KIRITIGAN PAYTI JANRLARINI ARRAYGA SOLMAPMAN

// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
db.books.updateMany({ genres: { $type: "string" } }, [
  {
    $set: {
      genres: {
        $map: {
          input: { $split: ["$genres", ","] },
          as: "g",
          in: { $trim: { input: "$$g" } },
        },
      },
    },
  },
]);
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

/// search function

async function findBookWithGenre(genre) {
  const books = await db.books.find({ genres: genre }).toArray();
  return books;
}
console.log(findBookWithGenre("detective"));
console.log(findBookWithGenre("adventure"));

/// register function

function register(name, age) {
  db.members.insertOne({
    name: name,
    age: age,
    member_with: new Date().toLocaleDateString("uz-UZ"),
  });
  return console.log("you are welcome " + name);
}
console.log(register("Gabriel", 26));

/// find function
async function findBookWithAuthor(author) {
  const books = await db.books.find({ authors: author }).toArray();
  return books;
}
console.log(findBookWithAuthor("Arthur Ignatius Conan Doyle"));

/// book rating function

function bookRating() {
  const books = db.orders.find().toArray();
  let obj = {};
  for (let i = 0; i < books.length; i++) {
    const key = books[i].book;
    const quantity = books[i].quantity || 0;
    obj[key] ? (obj[key] += quantity) : (obj[key] = quantity);
  }
  let mostBuyedBook = "";
  let max = 0;
  for (const key in obj) {
    if (obj[key] > max) {
      max = obj[key];
      mostBuyedBook = key;
    }
  }
  return console.log(
    "the most buyed book is " +
      mostBuyedBook +
      " and it was buyed " +
      max +
      " times \n the entitre rating",
    obj
  );
}

console.log(bookRating());

// sort by age function

async function sortByAge() {
  const members = await db.members.find().toArray();
  let upto18 = [];
  let upto30 = [];
  let from30 = [];
  let i = 0;
  while (i < members.length) {
    if (members[i].age <= 18) {
      upto18.push(members[i]);
    } else if (members[i].age <= 30) {
      upto30.push(members[i]);
    } else {
      from30.push(members[i]);
    }
    i++;
  }
  const x = members.reduce((sum, a) => sum + a.age, 0) / members.length;
  return console.log(
    {
      "under 18 years old": upto18,
      "up to 30 years old": upto30,
      "over 30 years old": from30,
    },
    "\n and middle age: " + x
  );
}
sortByAge();

// members qount

async function getMembersQount() {
  const member = await db.members.find().toArray();
  return console.log("members qount: " + member.length);
}
getMembersQount();

//the most active buyer

async function findMostActiveBuyer() {
  const orders = await db.orders.find().toArray();
  let obj = {};
  for (let i = 0; i < orders.length; i++) {
    const key = orders[i].name;
    const quantity = orders[i].quantity || 0;
    obj[key] ? (obj[key] += quantity) : (obj[key] = quantity);
  }
  let mostBuyedBook = "";
  let max = 0;
  for (const key in obj) {
    if (obj[key] > max) {
      max = obj[key];
      mostBuyedBook = key;
    }
  }
  return console.log(
    "the most active buyer is " +
      mostBuyedBook +
      " and it was buyed " +
      max +
      " times \n the entitre rating",
    obj
  );
}
findMostActiveBuyer();

/// add new book

async function addNewBook(authors, title, year, genres, quantity) {
  if (!authors || !title || !year || !genres || !quantity) {
    return console.log("not enough information");
  }
  const books = db.books.find().toArray();
  const newBook = {
    authors: authors,
    title: title,
    year: year,
    genres: genres,
    quantity: quantity,
  };
  if (books.find((book) => book.title === title)) {
    return console.log("this book is already in the library");
  } else {
    db.books.insertOne(newBook);
    return console.log("book added");
  }
}
addNewBook("John Ronald Reuel Tolkien", "The Hobbit", 1937, ["fantasy", "adventure", "epic"], 20);
addNewBook("John Ronald Reuel Tolkien", "The Lord of the Rings", 1954, ["fantasy", "adventure", "epic", "high fantasy"], 35);


buyBook("Zorro", "The Hobbit", 7);