let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200];

let mixBox = orders.map((order, index) => {
    return `${order} mang về ${revenues[index]} VNĐ`;
});
console.log(mixBox);
const resultTotal = revenues.reduce((previousValue, currentValue) => {
    return previousValue + currentValue
},0)
console.log("Tổng giá tiền của các đơn hàng là: ", resultTotal);


