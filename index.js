// problem 1

// volumeOfBox({ width: 2, length: 5, height: 1 }) //➞ 10
// volumeOfBox({ width: 4, length: 2, height: 2 }) //➞ 16
// volumeOfBox({ width: 2, length: 3, height: 5 }) //➞ 30
// function volumeOfBox(sizes) {
// 	let result = sizes.width * sizes.length * sizes.height
//     return result
// }

/////////////////////////////////////////////

// problem 2 

// cityFacts({
//   name: "Paris",
//   population: "2,140,526",
//   continent: "Europe"
// }) //➞ "Paris has a population of 2,140,526 and is situated in Europe"
// cityFacts({
//   name: "Tokyo",
//   population: "13,929,286",
//   continent: "Asia"
// }) //➞ "Tokyo has a population of 13,929,286 and is situated in Asia"
// function cityFacts(city) {
// 	return `${city.name} has a population of ${city.population} and is situated in ${city.continent}`
// }

/////////////////////////////////////

//problem 3

// freeShipping({ "Shampoo": 5.99, "Rubber Ducks": 15.99 }) //➞ false
// freeShipping({ "Flatscreen TV": 399.99 }) //➞ true
// freeShipping({ "Monopoly": 11.99, "Secret Hitler": 35.99, "Bananagrams": 13.99 }) //➞ true
// function freeShipping(order) {
//     let sum = 0
//     for (const key in order) {        
//         sum+=order[key]
//     }
//     if (sum>=50) {
//         return true;
//     } else {
//         return false;
//     }
// }

////////////////////////////////////

// problem 4

// toArray({ a: 1, b: 2 }) //➞ [["a", 1], ["b", 2]]
// toArray({ shrimp: 15, tots: 12 }) //➞ [["shrimp", 15], ["tots", 12]]
// toArray({}) //➞ []
// function toArray(obj) {
//     let arr=[]
// 	for (const key in obj) {
//         arr.push([key , obj[key]])
//     }
//     return(arr);
// }

////////////////////////////////////

// problem 5

// getBudgets([
//   { name: "John", age: 21, budget: 23000 },
//   { name: "Steve",  age: 32, budget: 40000 },
//   { name: "Martin",  age: 16, budget: 2700 }
// ]) //➞ 65700
// getBudgets([
//   { name: "John",  age: 21, budget: 29000 },
//   { name: "Steve",  age: 32, budget: 32000 },
//   { name: "Martin",  age: 16, budget: 1600 }
// ]) //➞ 62600

// function getBudgets(arr) {
// 	let sum=0
//     for (let i = 0; i < arr.length; i++) {
//         sum+=arr[i].budget
//     }
//     return(sum);
// }

/////////////////////////////////////////

// problem 6

// getStudentsWithNamesAndTopNotes([
//   { "name": "John", "notes": [3, 5, 4] },
//   { "name": "Max", "notes": [1, 4, 6] },
//   { "name": "Zygmund", "notes": [1, 2, 3] }
// ])
// // ➞ [
// //   { "name": "John", "topNote": 5 },
// //   { "name": "Max", "topNote": 6 },
// //   { "name": "Zygmund", "topNote": 3 }
// // ]

// function getStudentsWithNamesAndTopNotes(students) {
// 	let arr = []
//     for (let i = 0; i < students.length; i++) {        
//         let topNote = Math.max(...students[i].notes,0)
//         arr.push({name:students[i].name , topNote:topNote})
//     }
//     return(arr);
// }

////////////////////////////////////

// problem 7

// determineWinnerOfFight({
//   round1: {
//     me: 10,
//     spouse: 5,
//   },
//   round2: {
//     me: 5,
//     spouse: 20,
//   },
//   round3: {
//     me: 10,
//     spouse: 10,
//   },
// }) //➞ "NOBODY!"
// determineWinnerOfFight({
//   round1: {
//     me: 40,
//     spouse: 5,
//   },
//   round2: {
//     me: 9,
//     spouse: 10,
//   },
//   round3: {
//     me: 9,
//     spouse: 10,
//   },
// }) //➞ "SPOUSE!"

// function determineWinnerOfFight(obj) {
//     let mePts=0
//     let spousePts=0
//     for (const key in obj) {
//         if (obj[key].me>obj[key].spouse) {
//             mePts++
//         }else if(obj[key].me<obj[key].spouse){
//             spousePts++
//         }
//     }
//     if (mePts>spousePts) {
//         return("ME!");
//     }else if(mePts<spousePts){
//         return("SPOUSE!");
//     }else{
//         return("NOBODY!");
//     }
// }