/*Ти пишеш програму для кавового автомата. Покупчиня обирає напій, розмір чашки й кількість чашок:

Етап 1
Автомат знає чотири напої. Ціна за одну чашку:
• "espresso" — 40 грн
• "americano" — 45 грн
• "latte" — 60 грн
• "cappuccino" — 60 грн

Виведи в консоль напій, кількість чашок і загальну суму.*/

const drink = "americano";
const size = "L";
const cups = 6;

let price = 0;
let isValidDrink = true;

switch (drink) {
  case "espresso":
    price = 40;
    break;
  case "americano":
    price = 45;
    break;
  case "latte":
  case "cappuccino":
    price = 60;
    break;
  default:
    isValidDrink = false;
    console.log("Такого напою немає");
}

if (isValidDrink) {
  let sizeSurcharge = 0;
  let normalizedSize = size;

  switch (size) {
    case "S":
      sizeSurcharge = 0;
      break;
    case "M":
      sizeSurcharge = 10;
      break;
    case "L":
      sizeSurcharge = 20;
      break;
    default:
      normalizedSize = "S";
      sizeSurcharge = 0;
      break;
  }

  const unitPrice = price + sizeSurcharge;
  const totalSum = unitPrice * cups;

  console.log(`Напій: ${drink} (${normalizedSize})`);
  console.log("Кількість:", cups);
  console.log("Вартість замовлення:", totalSum);
}
