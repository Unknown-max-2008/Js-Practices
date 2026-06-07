let movieRatings = {};
let users = [];
let ratings = [
  "Alice Matrix 5",
  "Bob Matrix 4",
  "Alice Inception 5",
  "Charlie Matrix 3",
  "Bob Inception 5",
  "Alice Matrix 4"
];

function dataProcessing(element) {
    return element.split(" ");
}

function dataClassification(user, movie, rating) {
    if (movie in movieRatings) {
        movieRatings[movie]['rating'].push(rating);
    }
    else {
        movieRatings[movie] = {};
        movieRatings[movie]['rating'] = [];
        movieRatings[movie]['rating'].push(rating);
    }
    
    if (!users.includes(user)) {
        users.push(user);
        
    } 
}

function dataAcumulation(movie) {
   let arrayLength = movieRatings[movie]['rating'].length;
   let sum = movieRatings[movie]['rating'].reduce((acumulator, current) => acumulator + current, 0);
   let average = sum / arrayLength;
   movieRatings[movie]['average'] = average;
}

for (let element of ratings) { 
   let result1 = dataProcessing(element);
   dataClassification(result1[0].toLowerCase(), result1[1].toLowerCase(), parseInt(result1[2]));
}

for (let movie in movieRatings) {
    dataAcumulation(movie);
}

console.log(movieRatings);
console.log();
console.log(users);

// And the challenge for tomorrow, is rebuild this code with functions