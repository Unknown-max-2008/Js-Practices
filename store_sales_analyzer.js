let predefined_data = [
"Alicia BOOK 20",
"Bob GAME 50",
"Alicia PEN 5",
"Bob BOOK 20",
"Alicia BOOK 20",
"BOB game 50"
];

let dictionary = {};

for (element of predefined_data) {
    let user = element.toLowerCase().split(" ")[0];
    let item = element.toLowerCase().split(" ")[1];
    let cost = element.split(" ")[2];
    cost = parseInt(cost);
    
    if (user in dictionary) {
        if (item in dictionary[user]['items']) {
            dictionary[user]['items'][item]++;
            dictionary[user]['finalSpent'] += cost;
        }
        else {
            dictionary[user]['items'][item] = 1;
            dictionary[user]['finalSpent'] += cost;
            
        }
    }
    
    else {
        dictionary[user] = {};
        dictionary[user]['items'] = {};
        dictionary[user]['items'][item] = 1;
        dictionary[user]['finalSpent'] = cost;
    }
    
}
console.log(dictionary);