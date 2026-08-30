const currencyFirstEle = document.getElementById("currency-first")

const worthFirstEle = document.getElementById("worth-first");

const currencySecondEle = document.getElementById("currency-second");

const worthSecondEle = document.getElementById("worth-first");

const exchangeRateEle = document.getElementById("exchange-rate");

updateRate();

function updateRate() {
    fetch(`https://v6.exchange-api.com/v6${currencyFirstEle.value}`).then
    ((res) => res.json()).then((data)=> {
        const rate = data.conversion_rates[currencySecondEle.value];
        console.log(rate);
        exchangeRateEle.innerText = `1 ${currencyFirstEle.value} = 
        ${rate + " " + currencySecondEle.value}`

        worthSecondEle.value = (worthFirstEle.value * rate).toFixed
    })
}

currencyFirstEle.addEventListener("change", updateRate);

currencySecondEle.addEventListener("change", updateRate);

worthFirstEle.addEventListener("input", updateRate)