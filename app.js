



let n1 = Number(prompt("Son kiriting:"));
if (n1 % 2 === 0) {
    console.log("bu juft son");
} else {
    console.log(" bu toq son");
}



let a = Number(prompt("1-son:"));
let b = Number(prompt("2-son:"));
if (a > b) {
    console.log(":", a);
} else if (b > a) {
    console.log(":", b);
} else {
    console.log("");
}






let yil = Number(prompt("yug‘ilgan yilingiz:"));
let hozirgiYil = 2026;
console.log("yoshingiz:", hozirgiYil - yil);





let x = Number(prompt("1-son:"));
let y = Number(prompt("2-son:"));
let z = Number(prompt("3-son:"));

let max = x;
if (y > max) max = y;
if (z > max) max = z;

console.log("eng katta:", max);




let s1 = Number(prompt("1-son:"));
let s2 = Number(prompt("2-son:"));
let amal = prompt("amal kiriting (+, -, *, /):");

if (amal === "+") {
    console.log(s1 + s2);
} else if (amal === "-") {
    console.log(s1 - s2);
} else if (amal === "*") {
    console.log(s1 * s2);
} else if (amal === "/") {
    console.log(s1 / s2);
} else {
    console.log("noto‘g‘ri amal");
}







let n2 = Number(prompt("n="));
let sum = 0;

for (let i = 1; i <= n2; i++) {
    sum += i;
}
console.log("yig‘indi:", sum);




let n2=Number(prompt("n="))
for(let i=1; i<=10; i++){
   console.log(i*n2)
}