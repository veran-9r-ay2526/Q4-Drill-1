function calculateElec() {  
    let kwh = Number(document.getElementById('kwh').value);
    let classification;

    let error = document.getElementById("errorMsg");

    
    error.innerHTML = "";

    if (kwh < 0) {
        error.innerHTML = "Please input a non-negative number";
        return;
    }

    if (kwh < 100) {
        classification = "Discounted Electricity Rates";
    } else if (kwh <= 200) {
        classification = "Normal Residential Rate";
    } else if (kwh <= 300) {
        classification = "Typical Electricity Rate";
    } else if (kwh <= 500) {
        classification = "Higher Electricity Rate";
    } else if (kwh > 500) {
        classification = "Heavy Electricity Rate";
    }

    alert(`Your electricity consumption is classified as: ${classification}`);
}