let libraryReport = {};
let books = [
  "Alice Fiction",
  "Bob Science",
  "Alice Fiction",
  "Alice History",
  "Bob Science",
  "Charlie Fiction",
  "Bob History"
];

for (element of books) {
    part = element.toLowerCase().split(" ");
    student = part[0];
    bookCategory = part[1];
    if (student in libraryReport) {
        if (bookCategory in libraryReport[student]) {
            libraryReport[student][bookCategory]++;
        }
        else {
            libraryReport[student][bookCategory] = 1;
        }
    }
    else {
        libraryReport[student] = {};
        libraryReport[student][bookCategory] = 1;
    }
        
}

console.log(libraryReport);