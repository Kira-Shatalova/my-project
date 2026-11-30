/*const priceA = 250;
const priceB = 250;

if (priceA < priceB) {
    console.log("дешевше в магазині А");
} else if (priceA > priceB) {
 console.log("дешевше в магазині B");
} else {
    console.log("ціни однакові");
}*/

/*______________________________
1 задание
______________________________
const name = "Kira";
const age = 16;
const parentConsent = true;

const registrationAllowed = name !== "" && (age >= 18 || parentConsent);
if (registrationAllowed) {
  console.log("Реєстрацію дозволено");
} else {
  console.log("Реєстрацію відхилено");
}*/

/*____________________________________
2 задание
______________________________________
const hasTicket = true;
const hasPassport = false;
const hasResult = hasTicket && hasPassport;

if (hasResult) {
  console.log("можно на посадку");
} else {
  console.log("посадку забороненно");
  console.log(true && true ? "Можна на посадку" : "Посадку заборонено");
  console.log(true && false ? "Можна на посадку" : "Посадку заборонено");
  console.log(false && true ? "Можна на посадку" : "Посадку заборонено");
  console.log(false && false ? "Можна на посадку" : "Посадку заборонено");
}*/

/*__________________________________
3 задание 
____________________________________
const paidByCard = false;
const paidByCash = true;
const isPaid = paidByCard || paidByCash;

console.log(isPaid ? "Заказ оплачен" : "Оплата не прошла");
console.log(true || true ? "Заказ оплачен" : "Оплата не прошла");
console.log(true || false ? "Заказ оплачен" : "Оплата не прошла");
console.log(false || true ? "Заказ оплачен" : "Оплата не прошла");
console.log(false || false ? "Заказ оплачен" : "Оплата не прошла")*/

/*___________________________________
4 задача
___________________________________

const age = 15;
const withParent = true;
const hasTicket = true;

const registrationAllowed = hasTicket !=="" && (age >= 16 || withParent);
if (registrationAllowed) {
    console.log("можна в кино");
} else {
    console.log("вхід заборонено");
}*/

/*___________________________________
1. Перепиши вираз 'Привіт, ' + name + '!' через шаблонні рядки.
_____________________________________
let name = "Оля";
console.log(`Привіт, ${name}!`);*/

/*________________________________
Створи змінні firstName і lastName та виведи в консоль рядок 'Повне ім'я: ...' через ${}.
__________________________________
const firstName = "Kira";
const lastName = "Bogdan";
console.log(`Повне ім'я: ${firstName} ${lastName}`);*/

/*______________________________

 Маючи ціну price і кількість qty, виведи рядок 'Сума: ${price * qty} грн' з обчисленням усередині ${}.
 _______________________________
const price = 24;
const qty = 4;
console.log(`Сумма:${price * qty} грн`);*/

/*________________________________
 Створи багаторядковий рядок (наприклад, адресу з кількох рядків), використовуючи зворотні лапки.
 ________________________________
let address = `Україна,
місто Дніпро
вул. Сокол, 2`;
 console.log(address);*/

/*_________________________
 Знжка в кав'ярні
 __________________________
const hasLoyaltyCard = false;
const isStudent = false;
const isPensioner = true;

if (hasLoyaltyCard && (isStudent || isPensioner)) {
  console.log("Знижка 10%");
} else {
  console.log("Повна ціна");

  }*/

/*_____________________________________
Безкоштовна 
доставка
______________________________________*/
/*const total = 850;
const isPremium = false;
const city = "Львів";

if ((total >= 1000 || isPremium) && (city === "Київ" || city === "Львів")) {
  console.log("доставка бесплтаня");
} else {
  console.log("Доствка платная");
}
*/
/*_______________________________
Чи 
можна 
на 
пробіжку
________________________________
const hour = 8;
const temp = 12;
const isRaining = true;
const hasRaincoat = false;

if (hour < 7 || hour > 20) {
  console.log("Темно");
} else if (temp < -5 || temp > 30) {
  console.log("Занадто холодно або спекотно");
} else if (isRaining && !hasRaincoat) {
  console.log("Дощ, а дощовика немає");
} else {
  console.log("Біжимо!");
}*/
/*_________________________
Завдання:

Перепиши message через шаблонний рядок. У ньому не має бути жодного + і жодного \n.
Суму порахуй прямо всередині ${}.
Бонус: додай четвертий рядок Вік 16+: так або Вік 16+: ні, залежно від змінної age.
______________________________*/

/*const movie = "Дюна";
const tickets = 2;
const price = 150;
const age = 17;

const message = `Фільм: ${movie} 
Квитки: ${tickets}
До сплати: ${tickets * price} грн
Вік 16+: ${age >= 16 ? "так": "ні"}`;

const message =
  "Фільм: " +
  movie +
  "\n" +
  "Квитків: " +
  tickets +
  "\n" +
  "До сплати: " +
  tickets * price +
  " грн";

console.log(message);*/

/*____________________________
1. Виведи в консоль рядок 'Hello!' 10 разів за допомогою циклу for.
______________________________

for (let i = 0; i < 10; i++) {
  console.log("Hello!", i);
}*/

/*_________________________
 Виведи в консоль числа від 10 до 1 у зворотному порядку (for).
 _________________________
for (let i = 10; i > 0; i--){
  console.log(i);
}*/

/*________________________________
3. Порахуй і виведи в консоль суму парних чисел у діапазоні від 1 до 20 (for).
___________________________________
let sum = 0;
for (let i = 2; i <= 20; i += 2) {
  sum += i;
  console.log(sum);
}*/

/*_________________________
4. Виведи в консоль таблицю множення для числа 5 (for).
__________________________

for (let i = 1; i <= 10; i++) {
  console.log(`5 * ${i} = ${5 * i}`);
}*/

/*___________________________
Використовуючи while, виводь число і зменшуй його на 1, поки воно більше за 0.
_____________________________*/

/*let count = 7;
while (count > 0) {
  console.log(count);
  count--;
}*/

/*____________________________
6. Поясни різницю між while і do...while та наведи приклад кожного.
______________________________
while — цикл, що перевіряє умову перед кожним виконанням.
do...while — цикл, що виконує тіло хоча б раз, перевіряючи умову після.*/

/*let count = 10;
do {
 console.log(count);
 count--;
} while (count >= 0);


const totalPages = 8
const currentPage = 3

for (let i = 1; i <= totalPages; i++) {
  if (i === currentPage) {
    console.log(`Сторінка ${i} ви тут`);
  } else {
    console.log(`Сторінка ${i}`);
  }
}*/
/*_______________________________________
_________________________________________
const rating = 0;
const maxRating = 5;
let result = "";

for (let i = 1; i <= maxRating; i++) {
  if (i <= rating) {
    result += "★";
  } else {
    result += "☆";
  }
}
console.log(result);*/

/*_____________________________________________
_______________________________________________

const maxAttempts = 5;
const successAttempt = 3;
let attempt = 1;
let isLoaded = false;

do {
  if (attempt === successAttempt) {
    console.log(`Спроба ${attempt}:дані завантаженно`);
    isLoaded = true;
    break;
  }
  console.log(`Спроба ${attempt}:Виникла помилка, спробуйте ще раз`);
  attempt++;
} while (attempt <= maxAttempts);
if (!isLoaded) {
  console.log("сервер не доступний, спробуйте пізніше");
}

const openHour = 10;
const closeHour = 15;
const breakHour = 12;

for (let hour = openHour; hour < closeHour; hour++) {
  if (hour === breakHour) {
    continue;
  }
  console.log(`${hour}:00 — вільно`);
}*/

/*_____________________________________
Редагування;
статті;
______________________________________
const isLoggedIn = true;
const isBanned = true;
const isAuthor = false;
const isAdmin = true;

if (isLoggedIn && !isBanned && (isAuthor || isAdmin)) {
  console.log("Можна редагувати");
} else {
  console.log("Заборонено");
}*/

/*____________________________
чай кофе
______________________________

const likesCoffee = "coffee";
const likesTea = "tea";

let chosenDrink;

do {
  chosenDrink = prompt("'What would you like to drink: tea or coffee?");
} while (chosenDrink !== likesCoffee && chosenDrink !== likesTea);
console.log(`Your order: ${chosenDrink}. Thank you!`);*/

//SWITCH//

/*______________________________
. Маючи змінну plan ('free'/'pro'/'premium'), через switch виведи в консоль ціну: 0 / 199 / 399, інакше 'Невідомий план'
__________________________________
let plan = 'pro';


switch (plan) {
  case 'free':
    console.log(0);
    break;
  case 'pro':
    console.log(199);
    break;
  case 'premium':
    console.log(399);
    break;
  default:
    console.log('Невідомий план');
}*/

/*_____________________________
. Маючи число day (1–7), через switch виведи в консоль назву дня тижня.
_______________________________
let day = 1;

switch (day) {
  case 1:
    console.log("monday");
    break;
  case 2:
    console.log("tuesday");
    break;
  case 3:
    console.log("wednesday");
    break;
  case 4:
    console.log("thursday");
    break;
  case 5:
    console.log("friday");
    break;
  case 6:
    console.log("saturday");
    break;
  case 7:
    console.log("sunday");
    break;
  default:
    console.log("Невірний день тижня");
}*/

/*________________________________
3. Маючи змінну color ('red'/'yellow'/'green'), через switch виведи в консоль дію світлофора ('Стій'/'Увага'/'Їдь').
_________________________________

let color = "green";

switch (color) {
  case "red":
    console.log("Стій");
    break;
  case "yellow":
    console.log("Увага");
    break;
  case "green":
    console.log("Їдь");
    break;
  default:
    console.log("Невідомий колір");
}*/

/*________________________________
4. Маючи число month (1–12), через switch виведи в консоль відповідну пору року
__________________________________
let month = 10;

switch (month) {
  case 1:
    console.log("january");
    break;
  case 2:
    console.log("february");
    break;
  case 3:
    console.log("march");
    break;
  case 4:
    console.log("april");
    break;
  case 5:
    console.log("may");
    break;
  case 6:
    console.log("june");
    break;
  case 7:
    console.log("july");
    break;
  case 8:
    console.log("august");
    break;
  case 9:
    console.log("september");
    break;
  case 10:
    console.log("october");
    break;
  case 11:
    console.log("november");
    break;
  case 12:
    console.log("december");
    break;
  default:
    console.log("Невірний місяць");
}*/
/*второй вариант 

let month = 10;

switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Зима");
    break;
  case 3:
  case 4:
  case 5:
    console.log("Весна");
    break;
  case 6:
  case 7:
  case 8:
    console.log("Літо");
    break;
  case 9:
  case 10:
  case 11:
    console.log("Осінь");
    break;
  default:
    console.log("Невірний місяць");
}*/

/*______________________________________
 Поясни, навіщо в switch потрібен break і що станеться, якщо його прибрати.

 ответ Виконання «провалюється» в наступний case, навіть якщо він не відповідає значенню.
 ________________________________________*/


/*____________________________________________
1. Поясни різницю між параметром і аргументом функції.
відповідь аргумент -це конкретне значення яке передається при виклику . 
Параметр - змінна в оголошенні функції, 
*/

/*2_____________________________________
Що поверне функція з return без значення або без return взагалі?
відповідь - undefined
_____________________________________*/

/*3_____________________________________
 Напиши функцію average(a, b), яка повертає середнє арифметичне двох чисел, і виведи результат у консоль.
 

function average(a, b) {
  return (a + b) /2;
}

let result = average  (5,7);
console.log (result);*/


/*_______________________________________
Напиши функцію getRectangleArea(width, height) з параметрами за замовчуванням (width = 1, height = 1).
_________________________________________

function getRectangleArea(width = 1, height = 1) {
  return width * height;
}

console.log(getRectangleArea());
console.log( getRectangleArea(4,12));*/


/*_____________________________________
Напиши функцію isAdult(age), яка повертає true, якщо вік від 18 до 65 включно.
_______________________________________

function isAdult(age) {
  return age >= 18 && age <= 65;
}
console.log(isAdult(18));
console.log(isAdult(15));
console.log(isAdult(65));*/


/*_______________________________
Напиши функцію getDayPart(hour), яка повертає 'Ніч'/'Ранок'/'День'/'Вечір'. Виклич її для кількох значень і виведи в консоль.
_________________________________*/

function getDayPart(hour) {
  result = 'Ніч';

  if (hour >= 6 && hour <= 11) {
    result=('Ранок');
  } else if (hour >=12 && hour <= 17){
    result = 'День';
  } else if (hour >= 18 && hour <= 22) {
    result = 'Вечір';
  }
  return result;
}
console.log(getDayPart(4));
console.log(getDayPart(8));
console.log(getDayPart(16));
