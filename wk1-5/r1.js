let str = "JavaScript";

str.length;              // 10
str.toUpperCase();       // "JAVASCRIPT"
str.toLowerCase();       // "javascript"
str.indexOf("Script");   // 4
str.slice(0, 4);         // "Java"
str.substring(4, 10);    // "Script"
str.split("");           // ["J","a","v","a","S","c","r","i","p","t"]
str.replace("Java", "ECMA"); // "ECMAScript"
str.includes("Script");  // true

console.log(str.length);
console.log(str.toUpperCase());
console.log(str.toLowerCase());  
console.log(str.indexOf("Script"));   
console.log(str.slice(0, 4));         
console.log(str.substring(4, 10));    
console.log(str.split(""));           
console.log(str.replace("Java", "ECMA")); 
console.log(str.includes("Script"));  
