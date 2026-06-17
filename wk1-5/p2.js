/*
Array Methods:
    Push, Pop, shift, unshift, find, sort,filter, map, foeEach, include, slice,findlength, contact, reduce.
What is an array?
*/

const students = ['Jeremiah', 'Osaretin', 'ojo']
const second = ['Brian' , 'Clinton', 'Victor']
//console.log(students.length)

students.push('Ameerah')//Push is used to make an addition to an array.
//console.log(students.length)

//students.push(second)//Adds second to the array as an array in an array
students.push(...second)//Adds second to the array properly
console.log(students.length)
//console.log(students[4][0])
students[5] = 'tayib'

//console.log(students)

const last = ['timi', 'james', 'paul', 'juwon']

students.unshift(...last)//adds to the begining of the array

//students.pop()//removes the last value in the array
//students.shift()//removes the last value in the array

students.splice(students.indexOf('ojo'), 0, 'Esosa')//The 0 means do not replace but add before, 1 means remove 1 name after and so on....
students.splice(students.indexOf('Ameerah'),2)//Delete the value and the next value.
console.log(students)
console.log(students.length)


/*const people = students //whatever is in one is in the other
 const people = students.slice()//Slice creates a new array from an existing array.
*/
const people = [...students]//... does the same functon as slice()

//students.pop()
people.unshift('tomba')
//people.sort() // or .sort().reverse()

const numbers = [1,88,55,66,25,47]

//const firstT = people.find(person => person [3] == 't')
const firstT = people.filter(person => person [0] == 't')
console.log(people)
console.log(students)
console.log(students == people)
console.log(numbers.sort((x,y) =>(x-y)))//without this it sorts only the first number eg 13, 29, 7789, 890
console.log(firstT)
const firstTq = numbers.filter(numbers => numbers > 20)
//const smallName = people.filter(people => people.length(5))  ???Name less than? also names lessthan or equals to 5

console.log(smallName)
console.log(firstTq)