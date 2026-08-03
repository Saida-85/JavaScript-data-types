// closure  

function cashRegister() {
    let amount = 0;
    
    return function (payableAmount) {
        amount += payableAmount;
        return amount;
    };
}
let coffeeShopCashCounter = cashRegister();
let restaurantCashCounter = cashRegister();
let juiceBarCashCounter = cashRegister();

console.log('coffeeshop: ', coffeeShopCashCounter(200));
console.log('restaurantshop: ', restaurantCashCounter(300));
console.log('juicebar: ', juiceBarCashCounter(500));
console.log('coffeeshop: ', coffeeShopCashCounter(260));




