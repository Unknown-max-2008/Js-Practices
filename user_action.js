let events = [
  "Alice LOGIN",
  "Bob LOGIN",
  "Alice LOGOUT",
  "Charlie LOGIN",
  "Bob LOGOUT",
  "Bob LOGIN",
  "Alice LOGIN"
];

let dictionary = {}; 

for (element of events) { 
    let user = element.toLowerCase().split(" ")[0];
    let action = element.toLowerCase().split(" ")[1];
    if (user in dictionary) {
        if (action in dictionary[user]) {
            dictionary[user][action]++;
        }
        else {
            dictionary[user][action] = 1;
        }
  }
    else {
        dictionary[user] = {};
        dictionary[user][action] = 1;
    }
} 
console.log(dictionary);