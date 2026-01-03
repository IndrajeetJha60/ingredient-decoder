const analyzeBtn = document.getElementById("analyzeBtn");
const ingredientInput = document.getElementById("ingredientInput");
const resultContainer = document.getElementById("resultContainer");
const resultText = document.getElementById("resultText");
const loading = document.getElementById("loading");

analyzeBtn.addEventListener("click", async () => {
    const ingredients = ingredientInput.value.trim();

    if (!ingredients) {
        alert("Please enter some ingredients first!");
        return;
    }

    // 1. Show Loading, Hide Results
    loading.classList.remove("hidden");
    resultContainer.classList.add("hidden");
    analyzeBtn.disabled = true;

    try {
        // 2. Fetch from Backend (Port 5001)
        const response = await fetch("http://localhost:5001/api/explain", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ ingredients }),
        });

        const data = await response.json();

        if (response.ok) {
            // 3. Display Result (Formatted)
            let formattedText = data.result;

            // Make **bold text** actually bold
            formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

            // Make * list items look like bullet points
            formattedText = formattedText.replace(/^\* (.*$)/gm, "<li>$1</li>");

            // Convert new lines to breaks
            formattedText = formattedText.replace(/\n/g, "<br>");

            resultText.innerHTML = formattedText;
            resultContainer.classList.remove("hidden");
        } else {
            alert("Error: " + data.error);
        }

    } catch (error) {
        console.error("Fetch error:", error);
        alert("Could not connect to the server. Make sure the backend is running on Port 5001.");
    } finally {
        // 4. Reset UI
        loading.classList.add("hidden");
        analyzeBtn.disabled = false;
    }
});