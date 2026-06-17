let x = 5;
a = x++;      // 5 (post-increment)

x = 5;
b = ++x;      // 6 (pre-increment)

x = 5;
c = x--;      // 5 (post-decrement)

x = 5;
d = --x;      // 4 (pre-decrement)

console.log(a);  // 5
console.log(b);  // 6
console.log(c);  // 5
console.log(d);  // 4
