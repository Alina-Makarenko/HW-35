// let message;
// const choice = "juice";
// switch (choice) {
//   case "coffee":
//     message = "Кава";
//     break;
//   case "tea":
//     message = "Чай";
//     break;
//   case "juice":
//     message = "Сік";
//     break;
//   default:
//     console.log("Напій необрано");
// }
// console.log(message);

// const day = prompt("введіть день тижня").toLowerCase().trim();
// switch (day) {
//   case "monday":
//   case "tuesday":
//   case "wednesday":
//   case "thursday":
//   case "friday":
//     alert("це робочий день");
//     break;
//   case "saturday":
//   case "sunday":
//     alert("це вихідний день");
//     break;
//   default:
//     alert("не вірно введені дані");
//     break;
// }

// let season;
// const month = prompt("enter the month").toLowerCase().trim();
// switch (month) {
//   case "september":
//   case "october":
//   case "november":
//     season = alert("Autumn");
//     break;
//   case "december":
//   case "january":
//   case "february":
//     season = alert("Winter");
//     break;
//   case "march":
//   case "april":
//   case "may":
//     season = alert("Spring");
//     break;
//   case "june":
//   case "july":
//   case "august":
//     season = alert("Summer");
//     break;
//   default:
//     console.log(alert("You have not selected a month."));
// }
// console.log(season);

// let messages;
// const color = prompt("enter a color").toLowerCase().trim();
// switch (color) {
//   case "red":
//     message = alert("Stop");
//     break;
//   case "green":
//     message = alert("Go");
//     break;
//     case "yellow":
//     message = alert("Wait");
//     break;
//   default:
//     messages = alert("desired color was not found");
//     break;
// }
// console.log(message);

// const a = Number(prompt("Перше число:"));
// const b = Number(prompt("Друге число:"));
// const op = prompt("Операція (+ - * /):");
// let d;
// switch (op) {
//   case "+":
//     d = a + b;
//     break;
//   case "-":
//     d = a - b;
//     break;
//   case "*":
//     d = a * b;
//     break;
//   case "/":
//     d = a / b;
//     break;

//   default:
//     d = "неправильно введщено данні"
//     break;
// }
// console.log(alert(d))

// HW-36
// 1
let number = 1;
while( number <= 10){
    console.log(number);
    number += 1;
    
}
// 2
for (let i = 2; i <= 20; i +=2){
    console.log(i);
    
}
// 3
const seven = 7;
for( let i = 1; i <= 10; i +=1){
    console.log( seven * i);
}

// 4
const n = Number(prompt("Введіть число"));
for (let i = 1; i < 100; i+= 1){

if( i >= n){
break
}
console.log(i);

}

// 5
let a = 1
while(20 >= a){
    if(a % 3 === 0){
        a +=1
        continue;
       
    }
    console.log(a);
     a +=1;
}