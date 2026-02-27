function findSchemes() {
    const type = document.getElementById("userType").value;
    const resultDiv = document.getElementById("schemeResult");

    if(type === "") {
        resultDiv.innerHTML = "Please select a type.";
        return;
    }

    if(type === "small farmer") {
        resultDiv.innerHTML = "Recommended: PM-KISAN, Crop Insurance Scheme";
    } 
    else if(type === "woman entrepreneur") {
        resultDiv.innerHTML = "Recommended: Mudra Loan, Stand-Up India";
    }
}