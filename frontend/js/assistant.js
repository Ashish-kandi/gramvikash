function askAssistant() {
    const message = document.getElementById("userMessage").value;
    const resultDiv = document.getElementById("chatResult");

    if(message === "") {
        resultDiv.innerHTML = "Please enter a question.";
        return;
    }

    resultDiv.innerHTML = "Thinking...";

    setTimeout(() => {
        resultDiv.innerHTML = 
            `Gramvikash AI: Based on your query "${message}", please consult your nearest agriculture officer.`;
    }, 1000);
}