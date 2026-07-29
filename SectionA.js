// ===========================================
// Section A: Variables, Data Types & Type Conversion
// ===========================================


// Q1. Difference between var, let and const

/*
var
- Function scoped
- Can be redeclared
- Can be reassigned

let
- Block scoped
- Cannot be redeclared in the same scope
- Can be reassigned

const
- Block scoped
- Cannot be redeclared
- Cannot be reassigned
*/

// Example

for (var i = 0; i < 3; i++) {}

console.log(i); // 3

// If let is used

for (let j = 0; j < 3; j++) {}

// console.log(j); // Error because j is block scoped



// ===========================================
// Q2
// ===========================================

let x;

console.log(typeof x);
console.log(x + 5);

/*
Output

undefined
NaN

Explanation

typeof x returns "undefined"
undefined + 5 gives NaN
*/



// ===========================================
// Q3
// ===========================================

console.log(1 + "2");
console.log("5" - 2);
console.log("5" + 2 + 3);
console.log(3 + 2 + "5");

/*

Output

12
3
523
55

Explanation

1 + "2" -> string concatenation

"5" - 2
Subtraction converts string into number

"5" + 2 + 3
Starts with string so everything becomes string

3 + 2 + "5"
3 + 2 = 5
Then string concatenation

*/



// ===========================================
// Q4
// ===========================================

console.log(0 == false);
console.log(0 === false);
console.log(null == undefined);
console.log(null === undefined);
console.log(NaN == NaN);

/*

Output

true
false
true
false
false

Explanation

== checks only value after type conversion

=== checks both value and type

null == undefined is true only with ==

NaN is never equal to itself

*/



// ===========================================
// Q5
// ===========================================

console.log(Number(""));
console.log(String(""));
console.log(Boolean(""));

console.log(Number("0"));
console.log(String("0"));
console.log(Boolean("0"));

console.log(Number(0));
console.log(String(0));
console.log(Boolean(0));

console.log(Number(null));
console.log(String(null));
console.log(Boolean(null));

console.log(Number(undefined));
console.log(String(undefined));
console.log(Boolean(undefined));

console.log(Number([]));
console.log(String([]));
console.log(Boolean([]));

console.log(Number([5]));
console.log(String([5]));
console.log(Boolean([5]));

/*

Results

""

Number -> 0
String -> ""
Boolean -> false

"0"

Number -> 0
String -> "0"
Boolean -> true

0

Number -> 0
String -> "0"
Boolean -> false

null

Number -> 0
String -> "null"
Boolean -> false

undefined

Number -> NaN
String -> "undefined"
Boolean -> false

[]

Number -> 0
String -> ""
Boolean -> true

[5]

Number -> 5
String -> "5"
Boolean -> true

*/



// ===========================================
// Q6
// ===========================================

console.log(typeof null);

/*

Output

object

Explanation

This is a well-known bug in JavaScript.
It was kept for backward compatibility.

*/



// ===========================================
// Q7
// ===========================================

let age = Number(prompt("Enter your age"));

if (age >= 18) {
    alert("Eligible to vote");
} else {
    alert("Not eligible to vote");
}