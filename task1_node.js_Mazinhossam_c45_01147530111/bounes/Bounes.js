const init=5 
function Bonus(x){
return{
    increment:()=>++x,
    decrement:()=>--x,
    reset:()=>x
}
}
console.log(Bonus(init).increment());
console.log(Bonus(init).reset());
console.log(Bonus(init).decrement());
//=============================================
console.log("---------------------------------------------------");
//=============================================
const num=0
function createCounter(x) {
    const num = x ;
    return {
        increment: () => ++x,
        decrement: () => --x,
        reset: () => (x = num)
    };
}
const counter = createCounter(num);

console.log(counter.increment()); 
console.log(counter.increment()); 
console.log(counter.decrement()); 
console.log(counter.reset());     
console.log(counter.reset()); 


