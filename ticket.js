// ნაბიჯი 1: ფილმი 
// დაიბეჭდება: Cinema: Kino 10X, Movie: Space Crystal, Hall: 3, Time: 19:30
const cinemaName = "Kino 10X";
const movieName = "Space Crystal";
const hall = 3;
const startTime = "19:30";

console.log("Cinema: " + cinemaName);
console.log("Movie: " + movieName);
console.log("Hall: " + hall);
console.log("Time: " + startTime);

//  ნაბიჯი 2: მაყურებელი 
// ახალი არაფერი დაიბეჭდება, მხოლოდ ცვლადები იქმნება
const guestName = "Mariami";
let  row = 5;
let seat = 12;
let price = 15;
let isVip = false;

//  ნაბიჯი 3: ბილეთი 
// დაიბეჭდება ბილეთი: seat 12, Price: 15 GEL, VIP: false
console.log(`===== ${cinemaName} =====
Movie: ${movieName}
Hall: ${hall} | Time: ${startTime}
Guest: ${guestName}
Seat: row ${row}, seat ${seat}
Price: ${price} GEL
VIP: ${isVip}
====================`);

//  ნაბიჯი 4: ტიპები 
// პროგნოზი: movieName - string, hall - number, startTime - string, isVip - boolean
console.log(typeof movieName, typeof hall, typeof startTime, typeof isVip);

// ნაბიჯი 5: ადგილის გაცვლა 
// დაიბეჭდება: Your seat: 13, friend's seat: 12
let friendSeat = 13;
let temp = seat;
seat = friendSeat;
friendSeat = temp;

console.log(`Your seat: ${seat}, friend's seat: ${friendSeat}`);

// ნაბიჯი 6: VIP განახლება 
// დაიბეჭდება ახალი ბილეთი: seat 13, Price: 25 GEL, VIP: true
// isVip და price შექმნილია let-ით, ამიტომ მათი შეცვლა შეიძლება
isVip = true;
price = price + 10;

console.log("--- after upgrade ---");
console.log(`===== ${cinemaName} =====
Movie: ${movieName}
Hall: ${hall} | Time: ${startTime}
Guest: ${guestName}
Seat: row ${row}, seat ${seat}
Price: ${price} GEL
VIP: ${isVip}
====================`);

// ბონუსი: ჯგუფური შეკვეთა
// დაიბეჭდება: Group total: 55 GEL
const friendPrice = 15;
const groupTotal = price + friendPrice + friendPrice;

console.log(`Group total: ${groupTotal} GEL`);