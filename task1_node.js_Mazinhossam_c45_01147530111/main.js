// 1
// console.log(7 + Number("123") );
// --------------------------------------------------------------------------------

// 2
// const exm =false
// if(!exm) {
// console.log("Invalid");

// }else{
//     console.log("true");

// }
// ---------------------------------------------------------------------------------
// 3
// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0) {
//     continue;
//     }
//     console.log(i);
// }
// ---------------------------------------------------------------------------------
// 4
// const arr=[1,2,3,4,5]
// const even=arr.filter((num)=>num%2===0
// )
// console.log(even)

// ---------------------------------------------------------------------------------
// 5
// const arr1=[1,2,3]
// const arr2=[4,5,6]
// console.log([...arr1,...arr2]);
// ---------------------------------------------------------------------------------
// 6
// const day = 7
// switch (day) {
//     case 1:
//         console.log("sunday");
//         break;

//     case 2:
//         console.log("monday");
//         break;
//     case 3:
//         console.log("tuesday");
//         break;
//     case 4:
//         console.log("wednesday");
//         break;
//     case 5:
//         console.log("thursday");
//         break;
//     case 6:
//         console.log("friday");
//         break;
//     case 7:
//         console.log("saturday");
//         break;
//     default:
//         console.log("akhtar rakem 3adel");
// }
// -------------------------------------------------------------------------------------------------
// 7
// const x = ["a", "ab", "abc"];

// const lengths = x.map(function (y) {
//     y.length
//     return y.length
// })

// console.log(lengths);

// -------------------------------------------------------------------------------------------------
//8
// const num = 15
// function hambozo(x) {
//     if (x % 3 === 0 && x % 5 === 0) {
//         console.log("“Divisible by both”");

//     } else { log("Not Divisible by both"); }
// }
// hambozo(num)
// -------------------------------------------------------------------------------
// 9
// const num = 5
// const hambozo=(x)=>{
//   const square =  x**2
//     console.log(square);
    
// }
// hambozo(num)
// -------------------------------------------------------------------------------
// 10
// function hambozo({x , y}){
// console.log(`${x} is ${y} years old`);
// }
// const john={x:"john",y:25}
// hambozo(john)
// ----------------------------------------------------------------------------------------
// 11
// function sum (...Number){
//     var totalNumber=0
//    for (const i of Number) {
//     totalNumber+=i
//    }
//    return totalNumber
// }
// const allNumbers =sum(2,2,8,9,9,10) 
// console.log(allNumbers);



// ----------------------------------------------------------------------------------------
// 12
// function look(){
//     setTimeout(() => {
//         console.log("Success");
//     }, 3000);
// }
// look()
// ----------------------------------------------------------------------------------------
// 13
// function theBig(array) {
//   let bigest = array[0]; 
//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > bigest) {
//       bigest = array[i];
//     }
//   }
//   return bigest;
// }
// console.log(theBig([1, 3, 7, 2,9, 4])); 
// ------------------------------------------------------------------------------------------------
// 14
// const object = {name: "Mazin", age: 21}
// function hamada (test){
// return Object.keys(test)
// }
// console.log(hamada(object));
// -----------------------------------------------------------------------------------------
// 15

// function splits(myText){
//     return myText.split(" ")
// }
// console.log(splits("I hate the egypt"));

// ---------------------------------------------------------------------------------------------
// B. Part 2: Essay Questions (2.5 Grade):
// 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
// الفور ايتش بتستخدم  بس مع الاراي بس ومينفعش نوقفها ببريك 
// الفرو اوف بتشتغل ع اي حاجه ومش لازم اراي وتقدر توقفها ببريك او كونتينيو 
// -------------------------------------------------------------------------------------------
// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
//الهوستنج يعني اني الجافا اسكريبت بترفع المتغيرات لاعلي لو استخدمنا قبل التعريف يعني مثلا 
// var x
// console.log(x) = undefined
//  x =5
// انما الtdz دي برضو بيتعملها هوستنج ولكن دي المنطقه الفاصله مابين الاكسيس والانيشلايرز فا بتديني ايرور
// ------------------------------------------------------------------------------------------------------
// 3. What are the main differences between == and ===? (0.5
// == بتقارن القيمه بس ومش بتشوف النوع يعني لو انا عندي 5 و "5" هتديني ترو
// === بتقارن القيمه والنوع لو انا عندي 5 و "5" هتديني فولس
// -------------------------------------------------------------------------------------------------------
// 4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)
// التراي كاتش دي بتستخدم عشان انا اقدر امسك الايرور اللي بيحصل في الكود بتاعي عشان مايقفش البرنامج كله
// خصوصا في العمليات الاسنكرونوس اللي ممكن يحصل فيها ايرور في اي وقت فلازم امسك الايرور ده عشان مايقفش البرنامج
// -------------------------------------------------------------------------------------------------------
// What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
//النوع كونفيرجن دي انا اللي بعملها بنفسي زي مثلا لما بعمل نمبر("5") فانا حولت الستريج ل نمبر
// اما الكويرشن دي الجافا اسكريبت اللي بتعملها لوحدها زي مثلا لما بعمل 5 + "5" فالجافا اسكريبت حولت الرقم لستريج وعملت كونكاتينيشن  
// -------------------------------------------------------------------------------------------------------
// const init=5 
// function Bonus(x){
// return{
//     increment:()=>++x,
//     decrement:()=>--x,
//     reset:()=>x
// }
// }
// console.log(Bonus(init).increment());
// console.log(Bonus(init).reset());
// console.log(Bonus(init).decrement());
// ------------------------------------------------------------------------
// const num=0
// function createCounter(x) {
//     const num = x ;
//     return {
//         increment: () => ++x,
//         decrement: () => --x,
//         reset: () => (x = num)
//     };
// }
// const counter = createCounter(num);

// console.log(counter.increment()); 
// console.log(counter.increment()); 
// console.log(counter.decrement()); 
// console.log(counter.reset());     
// console.log(counter.reset()); 


