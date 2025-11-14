/* =========================================================
   Week 3 JavaScript Cheat Sheet
   (Save as: week3-cheatsheet.js)
   ---------------------------------------------------------
   How to use:
   1) Include this file with <script src="week3-cheatsheet.js"></script>
   2) Open DevTools (F12) → Console.
   3) Uncomment example lines to see results.
   ========================================================= */

import { PRODUCTS } from "./App/js/store";


/* =========================
   FUNCTIONS (CORE)
   =========================
   - A function is a reusable block of code with its own scope.
   - Call it to run it. If you don’t call it, it won’t run.
   - Return ends the function and hands back a value.
*/

/* Syntax of a function statement:

function name(parameter 1, parameter 2, ...) {

function getElement(array,indexNumber){   /
  return array[indexNumber];
}
//parameters === local variables (placeholder for values), inputs === arguments (values passed in) 
*/



// Function Statement (HOISTED) // hoisted means it is declared before it is used  

function add(a, b) {  //the hoisted portion of the function in this case is : function 
  return a + b;
}
console.log(add(2, 3)); // 5

// Function Expression (NOT hoisted) //not hoisted means it is declared after it is used
const multiply = function (a, b) {  //the not hoisted portion of the function in this case is : const, can also use let or var 
  return a * b;
};
console.log(multiply(3, 4)); // 12

// Parameters vs Arguments
function greet(name) {               // name = parameter
  return `Hello, ${name}!`;
}
// console.log(greet("Alice"));      // "Alice" is an argument

// Return ends execution immediately
function firstEven(nums) {
  for (let n of nums) {
    if (n % 2 === 0) return n;
  }
  return null;
}
// console.log(firstEven([1,3,5,8,9])); // 8


/* =========================
   HOISTING (IMPORTANT)
   =========================
   - Function statements are hoisted.
   - Function expressions / arrow functions are NOT hoisted.
*/
// ok();                 // ✅ works (statement hoisted)
function ok(){ /*...*/ }

// notOk();             // ❌ ReferenceError
const notOk = function(){ /*...*/ };


/* =========================
   CALLBACKS
   =========================
   - A callback is a function passed into another function.
   - Used in array methods, event handlers, timers, etc.
*/


function doTwice(fn) {   // yellow words 'dotwice' are built in html elements
  fn();
  fn();
}
// doTwice(() => console.log("Hi")); // "Hi" "Hi"


/* =========================
   ASYNCHRONY: setTimeout / setInterval
   =========================
   - setTimeout(fn, ms): run once after delay
   - setInterval(fn, ms): run repeatedly until cleared
*/

let tick = 0;
const id = setInterval(() => {
  // console.log("tick", ++tick);
  if (tick >= 3) clearInterval(id); // stop after 3 times
}, 1000);

// setTimeout(() => console.log("Runs later"), 500);


/* =========================
   ARROW FUNCTIONS
   =========================
   - Shorthand for function expressions.  // (not hoisted); can be used in place of function statements
   - `param => expression` (implicit return) // expression is optional
   - `param => { statements; return value; }` (block body) // return value is optional
*/

// const square = x => x * x;    
// console.log(square(5)); // 25

// //made into a function expression
// // function squareFunstatement (x){  //x is a parameter, x * x is the expression, return x * x
// //    return x * x
// // }

// const toSentence = (first, last) => {
//   const name = `${first} ${last}`;  //concatenate first and last; name === Martin Maldonado; name === parameter
//   return `Hello, ${name}.`;
// };
// console.log(toSentence("Martin", "Maldonado"));
// console.log(toSentence("Danny", "Gurl"));

/* =========================
   ARRAY METHODS (ESSENTIAL 5)
   =========================
   All take a callback with parameters like (value, index, array)
*/

// 1) forEach: iterate (no return)
//syntax: array.forEach(callback(currentValue, index, array))
const nums = [6, 4, 3, 2, 5, 1];
///Goes along with 5. sort order items (⚠️ mutates!) 
//nums.sort((a,b) => b - a) //order is descending
// nums.sort((a,b) => a - b)  //order is ascending
console.log(nums)
// nums.forEach(n => console.log(n+n)); //logs 12, 8, 6, 4, 10, 2
// console.log(nums); // [6, 4, 3, 2, 5, 1]
//forEach does not change the original array; the purpose of forEach in comparison to map is to iterate over the array and perform some operation on each element without affecting the original array
//This is useful when you:
// 1. want to perform some operation on each element of the array
// 2. want to perform some operation on each element of the array and return a value
// 3. want to perform some operation on each element of the array and return a value and store the result in a new array

// 2) map: transform → new array
//syntax: array.map(callback(currentValue, index, array))
// const doubled = nums.map(n => n * 2);
// console.log(doubled); // [12,8,6,4,10,2]
// console.log(nums); // [6, 4, 3, 2, 5, 1] //original array is unchanged; map function considers the changes made to the original array; creates a new array; Want to transform data without affecting the original, Need to keep the original data for other operations, Need to create a new array

// 3) filter: keep items that pass condition
//syntax: array.filter(callback(currentents that pass the condition
// const evens = nums.filter(n => n % 2 === 0);  //const means it is a constant, not a variable (hoisted) aka it is declared before it is used; const evens means evens is a constant (Value, index, array))
//creates a new array with only the elemnot a variable)
// console.log(evens); // [6,4,2] //evens is a new array with only the even numbers

// //reworking store.js 204
// function filterProducts(category){
//    if(category ==="all") return PRODUCTS
//    return PRODUCTS.filter(p => p.category === category)
// }

// 4) reduce: fold to a single value
//reduces an array to a single value
//can be used for sums, totals,aggregates, etc.
//syntax: array.reduce(callback(accumulator, currentValue), initial value ie 0) 
//accumulator is the initial value, currentValue is the current value in the array
// const sum = nums.reduce((acc, n) => acc + n, 0);
// console.log(sum); // 21
/*The reduce function iterates through the nums array, [6, 4, 3, 2, 5, 1], updating an accumulator (acc) at each step. The initial value for the accumulator is 0.

Here is the breakdown:

Start: acc is 0. The first number n is 6.
0 + 6 = 6 (The new acc is 6)
Next: acc is 6. The next number n is 4.
6 + 4 = 10 (The new acc is 10)
Next: acc is 10. The next number n is 3.
10 + 3 = 13 (The new acc is 13)
Next: acc is 13. The next number n is 2.
13 + 2 = 15 (The new acc is 15)
Next: acc is 15. The next number n is 5.
15 + 5 = 20 (The new acc is 20)
Final: acc is 20. The last number n is 1.
20 + 1 = 21 (The final acc is 21)
After iterating through all the numbers, the final value of the accumulator is 21, which is the result of the reduce function.
*/

// 5) sort: order items (⚠️ mutates!)
// Default compares as strings; provide a compare fn for numbers:
const asc = [...nums].sort((a, b) => a - b); // [6, 5, 4, 3, 2, 1], a is first, b is second
// const desc = [...nums].sort((a, b) => b - a); // [1, 2, 3, 4, 5, 6], b is first, a is second
// console.log(asc, desc);

// Sort objects by key:
const users = [
  { name: "Martin", age: 33 },
  { name: "Bob", age: 44 },
  { name: "Stacy", age: 24 }
];
// console.table(users.sort((a,b) => a.age - b.age));

/* BONUS: find / some / every */
const found = nums.find(n => n > 4);     // first > 4
const anyEven = nums.some(n => n % 2==0);// true if any
const allPos = nums.every(n => n > 0);   // true if all
// console.log(found, anyEven, allPos);


/* =========================
   STRING & NUMBER QUICKIES
   ========================= */
const s = "Hello World";
// console.log(s.toLowerCase(), s.includes("World"), s.indexOf("o"));

const n = 12.3456;
// console.log(n.toFixed(2)); // "12.35"
// console.log(Number.isNaN(Number("abc"))); // true


/* =========================
   COMPARISONS & LOGIC
   =========================
   - Prefer strict equality (===, !==)
   - && and || short-circuit and return a value
*/

const age = 19;
const canVote = age >= 18 ? "Yes" : "No";
// console.log(canVote); // "Yes"

// Short-circuit defaults:
const inputName = "";
const displayName = inputName || "Guest";
// console.log(displayName); // "Guest"


/* =========================
   DOM BASICS (SELECT / CHANGE)
   =========================
   - These require a real HTML page with matching elements.
   - Uncomment if you have elements present in the DOM.
*/

// SELECT
// const title = document.getElementById("title");
// const firstPara = document.querySelector(".text");
// const allItems = document.querySelectorAll("li");

// CHANGE CONTENT
// if (title) title.textContent = "New Title";

// STYLES & CLASSES
// if (firstPara) {
//   firstPara.style.color = "skyblue";
//   firstPara.classList.add("highlight");
// }

// CREATE / APPEND
// const list = document.getElementById("list");
// if (list) {
//   const li = document.createElement("li");
//   li.textContent = "New Item";
//   list.appendChild(li);
// }


/* =========================
   EVENTS (INTERACTIVITY)
   =========================
   - addEventListener("event", handler)
   - handler can be a named function or an arrow function
*/

// const btn = document.getElementById("btn");
// if (btn) btn.addEventListener("click", () => alert("Clicked!"));

// Prevent form submit (stay on page):
// const form = document.getElementById("myForm");
// if (form) form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const value = form.querySelector("input")?.value || "";
//   console.log("Submitted:", value);
// });


/* =========================
   COMMON PATTERNS & PITFALLS
   =========================
   - Avoid mutating arrays while iterating; use map/filter.
   - Don’t forget `return` inside arrow function blocks.
   - `sort()` mutates the original array (clone with [...arr]).
   - Arrow functions don’t have their own `this` (lexical this).
*/

// Example: clone before sort
const original = [3,2,1];
const sortedClone = [...original].sort((a,b) => a-b);
// console.log(original, sortedClone);


/* =========================
   PRACTICE SNIPPETS (UNCOMMENT)
   ========================= */

// 1) Write a function that returns the average:
function average(arr) {
  if (!arr.length) return 0;
  const total = arr.reduce((acc, n) => acc + n, 0);
  return total / arr.length;
}
// console.log(average([10, 20, 30])); // 20

// 2) Use filter + map to get names of adults:
const people = [
  {name: "Ana", age: 17},
  {name: "Luis", age: 21},
  {name: "Mia", age: 19},
];
// console.log(people.filter(p => p.age >= 18).map(p => p.name)); // ["Luis","Mia"]

// 3) Debounce (basic idea): wait until user stops typing
function debounce(fn, delay = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}
// const onInput = debounce((v) => console.log("Search:", v), 300);
// onInput("w"); onInput("wa"); onInput("wat"); // only last runs


/* =========================
   QUICK GLOSSARY
   =========================
- Function Statement: `function f(){}` (hoisted)
- Function Expression: `const f = function(){}` (not hoisted)
- Arrow Function: `const f = x => x * 2`
- Callback: A function passed to another function
- setTimeout / setInterval: schedule tasks; clear with clearTimeout/clearInterval
- Array Helpers: forEach (iterate), map (transform), filter (keep), reduce (fold), sort (order)
- Event Listener: Runs when the event occurs (click, submit, input)
- Prevent Default: Keep the browser from doing its default action
*/


/* =========================================================
   End of Week 3 Cheat Sheet
   ========================================================= */
