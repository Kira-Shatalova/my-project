/*_________________________
Світлофор
_________________________
const light = "yellow";

switch (light) {
  case "red":
    console.log("Стій");
    break;
  case "yellow":
    console.log("Чекай");
    break;
  case "green":
    console.log("Іди");
    break;
  default:
    console.log("світлофор зламався");
}*/


/*___________________________
Робочий день чи вихідний
______________________________

const day = 6;

switch (day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        console.log("Рабочий день");
        break;
    case 6:
    case 7:
        console.log("Віхідний");
        break;
    default:
        console.log("такого дня немає");
}
*/
/*_______________________
 Розміри одягу
 _________________________


const size = "L";
switch (size) {
    case "S":
        console.log("Маленький");
        break
    case "M":
        console.log("Середній");
        break;
    case "L":
        console.log("Великий");
        break;
    default:
        console.log("XL Немає такого розміру ")
}*/

/*______________
Калькулятор
________________*/
const a = 10;
const b = 2;
const operator = "+";

switch (operator) {
    case "+":
        console.log(`${a} + ${b} = ${a + b}`);
        break;
    case "*":
        console.log(`${a} * ${b} = ${a * b}`);
        break;
    case "-":
        console.log(`${a} - ${b} = ${a - b}`);
        break;
    case "/":
        console.log(`${a} / ${b} = ${a / b}`);
        break;
    default:
        console.log("Невідома дія");
}
