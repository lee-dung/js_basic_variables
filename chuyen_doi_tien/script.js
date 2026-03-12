
function convert() {
    let amount = document.getElementById("amount").value;
    let from = document.getElementById("fromCurrency").value;
    let to = document.getElementById("toCurrency").value;

    let result;

    // Tỉ giá giả sử
    let rate = 27000;

    if (from === "VND" && to === "USD") {
        result = amount / rate;
    }
    else if (from === "USD" && to === "VND") {
        result = amount * rate;
    }
    else {
        result = amount; // cùng loại tiền
    }

    document.getElementById("result").innerHTML =
        "Result: " + result.toFixed(2) + " " + to;
}
