let dictionary = {}; 
let inPut = ["ERROR: file not found", "INFO: system ok", "ERROR: disk full", "WARNING: low memory", "ERROR: timeout"]; 
let bigData = []; 

for (let element of inPut) { 
    let element_1 = element.split(": "); bigData.push(element_1[0]);
}

 for (let word of bigData) { 
    word = word.toLowerCase(); 
    if (word in dictionary) {
        dictionary[word] = dictionary[word] + 1; } 
    
    else { dictionary[word] = 1 } 
    
    } 
        
console.log(dictionary);