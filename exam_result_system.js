let grades = {};
let invGrades = [];
let dataInfo = [
  "Mario 85",
  "Alicia 92",
  "Bob seventy",
  "Mario 78",
  "Alicia 105",
  "John -5",
  "Bob 88",
  "Edwin 90",
  "Bob 900"
];

for (element of dataInfo) {
    let student = element.toLowerCase().split(" ")[0];
    let grade = element.split(" ")[1];
    grade = parseInt(grade)

   if (!isNaN(grade) && grade >= 0 && grade <= 100) {
    if (student in grades) {
        grades[student]['score'].push(grade);
    }
    else {
        grades[student] = {};
        grades[student]['score'] = [grade];
    }
   }
   
   else {
       invGrades.push(element);
   }

}

for (student in grades) {
    let arrayLength = grades[student]['score'].length;
    let sum = grades[student]['score'].reduce((acumulator, current) => acumulator + current, 0);
    let average = sum / arrayLength;
    grades[student]['average'] = average;
}

let bestStudent;
let bestAverage = -1;

for (student in grades) {
    let currentAverage = grades[student]['average'];
    if (currentAverage > bestAverage) {
        bestAverage = currentAverage;
        bestStudent = student;
    }
    
}

console.log("Valid student report: ")
console.log(grades);

console.log("Top Student: " + bestStudent);
console.log("Average: " + bestAverage);

console.log("Invalid entries report: ")
console.log(invGrades);