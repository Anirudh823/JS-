let a = 50;
let b = 400;

console.log("Values of variables before swap: a =", a, ", b=", b);

a = a * b;
a = a / b;
b = a / b;

console.log("Values of variables after swap: a=", a, "b=", b);
