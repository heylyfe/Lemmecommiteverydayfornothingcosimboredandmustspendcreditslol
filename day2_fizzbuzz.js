// Day 2: I wrote FizzBuzz like it was the Olympic finals
function fizzbuzz(n) {
  for (let i = 1; i <= n; i++) {
    const out = (i % 3 ? '' : 'Fizz') + (i % 5 ? '' : 'Buzz');
    console.log(out || i);
  }
}
fizzbuzz(100);
// 100 lines of output. none of them matter. beautiful.
