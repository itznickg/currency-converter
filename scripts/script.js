
"use strict";

const cadRate = 1.38;
const chfRate = 0.80;
const eurRate = 0.86;
const inrRate = 83.00;


function usdToCad() {
    let amount = Number(document.getElementById("usdCad").value);
    let result = document.getElementById("resultUsdCad");

    if (document.getElementById("usdCad").value == "" || amount < 0) {
        result.textContent = "Please enter a valid amount.";
    } else {
        result.textContent = (amount * cadRate).toFixed(2) + " CAD";
    }
}


function cadToUsd() {
    let amount = Number(document.getElementById("cadUsd").value);
    let result = document.getElementById("resultCadUsd");

    if (document.getElementById("cadUsd").value == "" || amount < 0) {
        result.textContent = "Please enter a valid amount.";
    } else {
        result.textContent = (amount / cadRate).toFixed(2) + " USD";
    }
}


function usdToChf() {
    let amount = Number(document.getElementById("usdChf").value);
    let result = document.getElementById("resultUsdChf");

    if (document.getElementById("usdChf").value == "" || amount < 0) {
        result.textContent = "Please enter a valid amount.";
    } else {
        result.textContent = (amount * chfRate).toFixed(2) + " CHF";
    }
}


function chfToUsd() {
    let amount = Number(document.getElementById("chfUsd").value);
    let result = document.getElementById("resultChfUsd");

    if (document.getElementById("chfUsd").value == "" || amount < 0) {
        result.textContent = "Please enter a valid amount.";
    } else {
        result.textContent = (amount / chfRate).toFixed(2) + " USD";
    }
}


function usdToEur() {
    let amount = Number(document.getElementById("usdEur").value);
    let result = document.getElementById("resultUsdEur");

    if (document.getElementById("usdEur").value == "" || amount < 0) {
        result.textContent = "Please enter a valid amount.";
    } else {
        result.textContent = (amount * eurRate).toFixed(2) + " EUR";
    }
}


function eurToUsd() {
    let amount = Number(document.getElementById("eurUsd").value);
    let result = document.getElementById("resultEurUsd");

    if (document.getElementById("eurUsd").value == "" || amount < 0) {
        result.textContent = "Please enter a valid amount.";
    } else {
        result.textContent = (amount / eurRate).toFixed(2) + " USD";
    }
}


function usdToInr() {
    let amount = Number(document.getElementById("usdInr").value);
    let result = document.getElementById("resultUsdInr");

    if (document.getElementById("usdInr").value == "" || amount < 0) {
        result.textContent = "Please enter a valid amount.";
    } else {
        result.textContent = (amount * inrRate).toFixed(2) + " INR";
    }
}


function inrToUsd() {
    let amount = Number(document.getElementById("inrUsd").value);
    let result = document.getElementById("resultInrUsd");

    if (document.getElementById("inrUsd").value == "" || amount < 0) {
        result.textContent = "Please enter a valid amount.";
    } else {
        result.textContent = (amount / inrRate).toFixed(2) + " USD";
    }
}


document.getElementById("btnUsdCad").addEventListener("click", usdToCad);
document.getElementById("btnCadUsd").addEventListener("click", cadToUsd);

document.getElementById("btnUsdChf").addEventListener("click", usdToChf);
document.getElementById("btnChfUsd").addEventListener("click", chfToUsd);

document.getElementById("btnUsdEur").addEventListener("click", usdToEur);
document.getElementById("btnEurUsd").addEventListener("click", eurToUsd);

document.getElementById("btnUsdInr").addEventListener("click", usdToInr);
document.getElementById("btnInrUsd").addEventListener("click", inrToUsd);


function clearAll() {
    document.getElementById("usdCad").value = "";
    document.getElementById("cadUsd").value = "";
    document.getElementById("usdChf").value = "";
    document.getElementById("chfUsd").value = "";
    document.getElementById("usdEur").value = "";
    document.getElementById("eurUsd").value = "";
    document.getElementById("usdInr").value = "";
    document.getElementById("inrUsd").value = "";

    document.getElementById("resultUsdCad").textContent = "Result will appear here.";
    document.getElementById("resultCadUsd").textContent = "Result will appear here.";
    document.getElementById("resultUsdChf").textContent = "Result will appear here.";
    document.getElementById("resultChfUsd").textContent = "Result will appear here.";
    document.getElementById("resultUsdEur").textContent = "Result will appear here.";
    document.getElementById("resultEurUsd").textContent = "Result will appear here.";
    document.getElementById("resultUsdInr").textContent = "Result will appear here.";
    document.getElementById("resultInrUsd").textContent = "Result will appear here.";

    document.getElementById("usdCad").focus();
}


document.getElementById("clearButton").addEventListener("click", clearAll);
