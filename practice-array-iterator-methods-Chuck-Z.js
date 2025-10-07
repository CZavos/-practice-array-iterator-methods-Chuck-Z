//Task 1
let cities = ["Emporia", "Paphos", "New York", "Kansas City", "Minneapolis"];
cities.forEach(city => console.log(city.toUpperCase()));
//Task 2
let numbers6 = [1, 2, 3, 4, 5];
let squares = numbers6.map(num => num ** 2);
console.log(squares);
//Task 3
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores);
//Task 4
let favoriteFood = ["Steak", "Sushi", "Shrimp", "", "Twinkies", "Chicago-style Pizza"];
let foodLength = favoriteFood.find(food => food.length > 4);
console.log("First food with more than 4 letters:", foodLength);
let foodLengthIndex = favoriteFood.findIndex(food => food.length > 4);
console.log("Index of that food:", foodLengthIndex);
