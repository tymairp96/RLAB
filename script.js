// Step 1

const csvData = "ID,Name,Occupational.Age\n42,Bruce,Knight,41\n57,Bob,FryCook,19\n63,Blaine,QuizMaster,58\n98,Bill,DoctorsAssistant,26"
const rows = csvData.split('\n') ;
console.log(rows) ;

// step 2
  const twoDimensionalArray = [];
    for (let i = 0; i < rows.length; i++) {
    const rowsValues = rows[i].split(',') ;
    twoDimensionalArray.push(rowsValues);
    }
  
console.log(twoDimensionalArray);

// Step 3

const headers = twoDimensionalArray[0].map(header => header.toLowerCase());
const arrayOfObjects = [] ;
for(let i = 1 ; i < twoDimensionalArray.length ; i++) {
    const rows = twoDimensionalArray[i] ;
    const newObject = {}; 

 for(let j = 0 ; j < rows.length ; j++ ) {
    const key = headers[j] ;
    const value = rows[j] ;
    newObject[key] = value ; 
} 
    
    arrayOfObjects.push(newObject) ;

 }
console.log(arrayOfObjects) ; 

// Step 4

arrayOfObjects.pop()
console.log("After removing the last element:" , arrayOfObjects);

arrayOfObjects.splice(1, 0, { id: "48", name: "Barry", occupation: "Runner", "occupational.age": "25" });
console.log("After adding an object to the end:" , arrayOfObjects);

arrayOfObjects.push({ id: "7", name: "Bilbo", occupation: "None", "occupational.age": "111" });
console.log("After adding an object to the end:", arrayOfObjects);

let totalAge = 0
for (let i = 0 ; i < arrayOfObjects.length ; i++ ) {
    const age = Number(arrayOfObjects[i]["occupational.age"]);
    totalAge += age ;
    }
    const averageAge = totalAge / arrayOfObjects.length;
    console.log(`The average age is ${averageAge}`) ; 

    // step 5 
    
 

const arrayOfObjects = [
  { id: "42", name: "Bruce", "occupational.age": "41" },
  { id: "48", name: "Barry", occupation: "Runner", "occupational.age": "25" },
  { id: "57", name: "Bob", "occupational.age": "19" },
  { id: "63", name: "Blaine", "occupational.age": "58" },
  { id: "7", name: "Bilbo", occupation: "None", "occupational.age": "111" }
];

const headers = Object.keys(arrayOfObjects[0]);
const headerString = headers.join(',');

const dataRows = [];
for (const obj of arrayOfObjects) {
  const values = Object.values(obj);
  dataRows.push(values.join(','));
}

const finalCsvString = `${headerString}\n${dataRows.join('\n')}`;

console.log(finalCsvString);

// let headings = rows[0].split('.') ;
// let numberofColumns = headings.length ;
//  console.log(headings) ;
//  console.log (numberofColumns) ; 

