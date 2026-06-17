let arr = [1, 2, 3];

arr.push(4);        
arr.pop();          
arr.unshift(0);     
arr.shift();        

arr.indexOf(2);     
arr.includes(3);    
arr.join("-");      

let doubled = arr.map(num => num * 2);  
let evens = arr.filter(num => num % 2 === 0);  
let sum = arr.reduce((total, num) => total + num, 0);  

// Looping through arrays
arr.forEach(num => console.log("looping through arrays: " + num));

// Outputs
arr.push(4);
console.log("using .push: ", arr); // [1,2,3,4] - add to end
arr.pop();
console.log("using .pop: ", arr);  // [1,2,3] - remove from end
arr.unshift(0);
console.log("using .unshift: ", arr); // [0,1,2,3] - add to front
arr.shift();
console.log("using .shift: ", arr);        // [1,2,3] - remove from front

console.log("indexOf 2: ", arr.indexOf(2));  // 1
console.log("includes 3: ", arr.includes(3));  // true
console.log("join with '-': ", arr.join("-"));  // "1-2-3"

console.log("doubled: ", doubled);  // [2,4,6]
console.log("evens: ", evens);  // [2]
console.log("sum: ", sum);  // 6
