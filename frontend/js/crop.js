function predictDisease() {
    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "Analyzing image...";

    fetch("http://127.0.0.1:5000/predict", {
        method: "POST"
    })
    .then(response => response.json())
    .then(data => {
        resultDiv.innerHTML = `
            <strong>Disease:</strong> ${data.disease} <br>
            <strong>Treatment:</strong> ${data.treatment}
        `;
    })
    .catch(error => {
        resultDiv.innerHTML = "Server connection failed.";
    });
}