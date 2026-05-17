//Calculate total bill with 13% discount

let price1 = Number(prompt("Enter price of item 1:"));
let price2 = Number(prompt("Enter price of item 2:"));
let price3 = Number(prompt("Enter price of item 3:"));

let total = price1 + price2 + price3;
let discount = total * 13 / 100;

let finalBill = total - discount;

alert(`Your final bill after 13% discount is: ${finalBill}`);