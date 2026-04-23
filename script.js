var a = "hello"
var b = 5
var c

console.log(c)
console.log(a === b)
console.log(a == "hello")
console.log(a * b)
console.log(typeof b)
console.log(typeof a)

var sum = +prompt("Введите сумму покупки в $")

if (isNaN(sum) || sum <= 0) {
    console.log("Ошибка: введите корректное число")
} else if (sum < 100) {
    console.log("Скидки нет. Итого: " + sum.toFixed(2) + "$")
} else if (sum >= 100 && sum <= 500) {
    var result = sum - sum * 0.05
    console.log("Скидка 5%. Итого: " + result.toFixed(2) + "$")
} else if (sum > 500 && sum <= 1000) {
    var result = sum - sum * 0.10
    console.log("Скидка 10%. Итого: " + result.toFixed(2) + "$")
} else {
    var result = sum - sum * 0.15
    console.log("Скидка 15%. Итого: " + result.toFixed(2) + "$")
}

// var a = "hello"
// var b = 5
// var c
//
// console.log(c)
// console.log(a === b)
// console.log(a == "hello")
// console.log(a * b)
// console.log(typeof b)
// console.log(typeof a)
//
// console.log(a + b)
// console.log(b + b)
// console.log("3" + "4")
// console.log("3" * "4")
// console.log(b == "5")
// console.log(b === "5")
// console.log(0 === false)
// console.log(null === undefined)
//
// var sum = +prompt("Введите сумму покупки в $")
//
// if (isNaN(sum) || sum <= 0) {
//     console.log("Ошибка: введите корректное число")
// } else if (sum < 100) {
//     console.log("Скидки нет. Итого: " + sum.toFixed(2) + "$")
// } else if (sum >= 100 && sum <= 500) {
//     var result = sum - sum * 0.05
//     console.log("Скидка 5%. Итого: " + result.toFixed(2) + "$")
// } else if (sum > 500 && sum <= 1000) {
//     var result = sum - sum * 0.10
//     console.log("Скидка 10%. Итого: " + result.toFixed(2) + "$")
// } else {
//     var result = sum - sum * 0.15
//     console.log("Скидка 15%. Итого: " + result.toFixed(2) + "$")
// }