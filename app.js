// js basic code execution with golbal execution context;

// var a = 10;
// function double(num) {
//     var result = num * 2;
//     return result;
// }
// var doubledValue = double(a);
// console.log("Doubled Value:", doubledValue);


// hoisting example for var
// console.log(x); // undefined due to hoisting
// console.log(test) // function definition due to hoisting
// // console.log(arrowFunc) //arrow function undefined due to hoisting
// // console.log(arrowFunc()) //arrow function undefined due to hoisting
// var x = 5;
// function test() {
//     console.log(x); // undefined due to hoisting
// }
// const arrowFunc = () => {
//     let a = 10;
//     console.log(x); // 5
// }
// arrowFunc()
// test();
// console.log(x); // 5


// function execution in variable environment
// console.log(a); // undefined due to hoisting
// console.log(outer); // function definition due to hoisting
// console.log(outer2); // function definition due to hoisting

// var a = 1;
// function outer() {
//     var a = 10;

// }
// function outer2() {
//     var a = 20;
// }
// outer();
// outer2();
// console.log(a); // 1


// window and this keyword
// var a = 10;
// console.log(window.a); // 10
// console.log(this.a); // 10
// function test() {
//     var a = 20;
//     console.log(window.a);
//     console.log(this.a); // 10
// }
// test();


// scope chain and lexical environment
// var globalVar = "global";
// function outerFunction() {
//     var outerVar = "outer";
//      innerFunction();
//     function innerFunction() {
//         var innerVar = "inner";
//         function innerMostFunction() {
//             var innerMostVar = "innerMost";
//             console.log(innerMostVar);
//              console.log(innerVar);
//         console.log(outerVar);
//         console.log(globalVar);
//         }
//         innerMostFunction()
       
//     }
   
//     // console.log(innerVar); // ReferenceError: innerVar is not defined
// }
// outerFunction()



// // let and const declaration and temporal dead zone
// console.log(a); // ReferenceError: Cannot access 'a' before initialization
// // console.log(b); // ReferenceError: Cannot access 'b' before initialization
// var a = 10;
// let b = 20;
// const c = 30;
// console.log(a); // 10
// console.log(b); // 20
// console.log(c); // 30
// const d = 10;
// d = 40 //
// let b= 50 //SyntaxError: Identifier 'b' has already been declared





// block scope with let and const and var shadowing
var x = 10; // global scope
let y = 20; // global scope
const z = 30; // global scope

{
    var x = 40; // function scope or global scope (if not in a function)
    // let y = 50; // block scope
    // shadowing global y
    const z = 60; // block scope
    console.log(x); // 40
    console.log(y); // 50
    console.log(z); // 60
}
console.log(x); // 40
console.log(y); // 20
console.log(z); // 30
// function test() {
//     var x = 70; // function scope
//     let y = 80; // block scope
//     const z = 90; // block scope
//     console.log(x); // 70
//     console.log(y); // 80

//     console.log(z); // 90
// }
// test();
// console.log(x); // 40
// console.log(y); // 20
// console.log(z); // 30
// console.log(a); // ReferenceError: a is not defined

// function scope and block scope with var, let and const
// function example() {
//     if (true) {
//         var functionScopedVar = "I am function scoped";
//         let blockScopedLet = "I am block scoped (let)";
//         const blockScopedConst = "I am block scoped (const)";
//         console.log(functionScopedVar); // Accessible here
//         console.log(blockScopedLet); // Accessible here
//         console.log(blockScopedConst); // Accessible here
//     }
//     console.log(functionScopedVar); // Accessible here
//     // console.log(blockScopedLet); // Uncaught ReferenceError: blockScopedLet is not defined
//     // console.log(blockScopedConst); // Uncaught ReferenceError: blockScopedConst is not defined
// }
// example();
// console.log(functionScopedVar); // Uncaught ReferenceError: functionScopedVar is not defined
// console.log(blockScopedLet); // Uncaught ReferenceError: blockScopedLet is not defined
// console.log(blockScopedConst); // Uncaught ReferenceError: blockScopedConst is not defined
// const obj = { a: 10, b: 20 };
// obj.a = 30; // Allowed
// obj.b = 40; // Allowed
// console.log(obj); // { a: 30, b: 40 }
// obj = { a: 50, b: 60 }; // Error: Assignment to constant variable.
// console.log(obj); // { a: 50, b: 60 }
// const arr = [1, 2, 3];
// arr.push(4); // Allowed

// console.log(arr); // [1, 2, 3, 4]
// arr[0] = 10; // Allowed
// console.log(arr); // [10, 2, 3, 4]
// arr = [5, 6, 7]; // Error: Assignment to constant variable.
// console.log(arr); // [5, 6, 7]

// function scope vs block scope with var, let and const
// function scopeExample() {
//     if (true) {
//         var functionScopedVar = "I am function scoped";
//         let blockScopedLet = "I am block scoped (let)";
//         const blockScopedConst = "I am block scoped (const)";
// console.log(functionScopedVar); // Accessible here
//         console.log(blockScopedLet); // Accessible here
// console.log(blockScopedConst); // Accessible here   
//     }
    // console.log(functionScopedVar); // Accessible here
// console.log(blockScopedLet); // Uncaught ReferenceError: blockScopedLet is not defined
// console.log(blockScopedConst); // Uncaught ReferenceError: blockScopedConst is not defined
// }
// scopeExample();
// console.log(functionScopedVar); // Uncaught ReferenceError: functionScopedVar is not defined
// console.log(blockScopedLet); // Uncaught ReferenceError: blockScopedLet is not defined
// console.log(blockScopedConst); // Uncaught ReferenceError: blockScopedConst is not defined
