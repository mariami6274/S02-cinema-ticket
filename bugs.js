const discount = 5;
// TypeError: const ცვლადს ახალი მნიშვნელობა ვერ მიენიჭება

let price = 25;
price = price - discount;
// SyntaxError: template literal არ იყო დახურული

console.log(`Final price: ${price} GEL`);
// ლოგიკური შეცდომა: ${} მუშაობს მხოლოდ backtick-ებში

console.log(`Discount: ${discount} GEL`);
let seat = 7;
// SyntaxError: seat უკვე გამოცხადებული იყო

seat = 8;
// ReferenceError: Seat და seat სხვადასხვა სახელია
console.log(seat);