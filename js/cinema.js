//Ти пишеш програму для каси кінотеатру. Вона знайомиться з глядачкою, перевіряє її вік, пропонує зал, рахує вартість квитків
// і видає їх, якщо вистачає грошей.

//1 Змінні Створи необхідні змінні для імені глядачки, її віку та грошей і правильно їх назви.
//4 Привітання Виведи одним повідомленням: «Привіт! Мене звати Кіра, мені 20 років».

//5 Можна дивитися Фільм можна дивитися з 12 років. Якщо вік підходить, виведи «Фільм можна дивитися».
//8 Назва залу За номером виведи назву: 1 «Звичайний», 2 «3D», 3 «VIP».
//9 Ціна квитка Додай кожному залу ціну квитка: 100, 150 і 250 грн.
//Виведи повідомлення: «Зал: 3D, квиток: 150 грн».

//12 Кількість квитків Створи змінну для кількості квитків
//13 Вартість Порахуй, скільки коштують усі квитки.
//15 Решта Якщо грошей вистачає, виведи решту.
//16 Не вистачає Якщо грошей не вистачає, виведи, скільки бракує.
//17 Друк квитків Після оплати виведи «Квиток 1», «Квиток 2» і так далі.

const name = "Inna";
const age = 5;
const money = 400;
const hallNumber = 1;
const ticketCount = 3;

let hallName = "";
let price = 0;


console.log(`${name},${age},${money}`);

console.log(typeof name, typeof age, typeof money);
console.log(`Привіт! мене звати  ${name},мені ${age}`);

if (age >= 12) {
    console.log("Фільм можна дивитися");
} else  {
    console.log("фільм с 12 років");
}

switch (hallNumber) {
    case 1:
        hallName = "Звичайний";
        price = 100;
        break;
    case 2:
        hallName = "3D";
        price = 150;
        break;
    case 3:
        hallName = "VIP";
        price = 250;
        break;
    default:
        console.log("Такого залу немає");  
}
console.log(hallName);
console.log(price);
console.log(`Зал:${hallName} квиток: ${price} `);


const total = ticketCount * price;

console.log(`До сплати: ${total} грн`);

if (money > total ) {
    console.log(`решта : ${money - total}`);
    for (let i = 1; i <= ticketCount; i++){
        console.log(`Квиток ${i}`);
    }
} else {
    console.log(`Не вистачає: ${total - money} грн`);
}
