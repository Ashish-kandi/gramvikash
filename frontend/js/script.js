function predictDisease() {
    const resultDiv = document.getElementById("result");

    resultDiv.innerHTML = "Predicting... Please wait ⏳";

    fetch("http://127.0.0.1:5000/predict", {
        method: "POST"
    })
    .then(response => response.json())
    .then(data => {
        resultDiv.innerHTML =
            "Disease: " + data.disease + "<br>" +
            "Treatment: " + data.treatment;
    })
    .catch(error => {
        resultDiv.innerHTML = "Server connection failed";
    });
}
function startVoice() {

    if (!('webkitSpeechRecognition' in window)) {
        alert("Voice recognition not supported in this browser. Use Google Chrome.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;

    const resultDiv = document.getElementById("result");

    recognition.onstart = function() {
        resultDiv.innerHTML = "Listening... 🎤";
    };

    recognition.onresult = function(event) {

        const speech = event.results[0][0].transcript;
        let text = speech.toLowerCase();

        resultDiv.innerHTML =
            "<b>You said:</b> " + speech +
            "<br><br>Analyzing problem... ⏳";

        if (text.includes("rice")) {
            resultDiv.innerHTML +=
                "<br><h3>Possible Issue: Rice Blast</h3>";
        }
        else if (text.includes("tomato")) {
            resultDiv.innerHTML +=
                "<br><h3>Possible Issue: Tomato Leaf Blight</h3>";
        }
        else if (text.includes("cotton")) {
            resultDiv.innerHTML +=
                "<br><h3>Possible Issue: Cotton Wilt</h3>";
        }
        else {
            resultDiv.innerHTML +=
                "<br><h3>Please upload image for better analysis.</h3>";
        }
    };

    recognition.onerror = function(event) {
        resultDiv.innerHTML = "Voice recognition error.";
        console.log(event.error);
    };

    recognition.start();
}