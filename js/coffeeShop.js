const name = "Кіра";
const money = 200;
console.log(`Покупчиня: ${name}. Гроші: ${money} грн`);

const choice = 3; 
const count = 4; 

console.log("\nМеню:");
console.log("1 - Какао, 60 грн");
console.log("2 - Чай, 40 грн");
console.log("3 - Лимонад, 50 грн");

let drinkName = "";
let price = 0 ;

switch (choice) {
  case 1:
    drinkName = "Какао";
    price = 60;
    break;
  case 2:
    drinkName = "Чай";
    price = 40;
    break;
  case 3:
    drinkName = "Лимонад";
    price = 50;
    break;
  default:
    console.log("Такого напою немає");
}

if (price > 0) {
  console.log(`Ви обрали: ${drinkName}. Ціна: ${price} грн`);

  const total = price * count;

  if (money >= total) {
    const change = money - total;
    console.log(`Оплачено! Ваша решта: ${change} грн`);

    for (let i = 1; i <= count; i++) {
      console.log(`Склянка ${i} готова`);

      if (i % 3 === 0) {
        console.log("Печиво в подарунок!");
      }
    }
  } else {
    const missing = total - money;
    console.log(`Не вистачає грошей. Бракує: ${missing} грн`);
  }
}
