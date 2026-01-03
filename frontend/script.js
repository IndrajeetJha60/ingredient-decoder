const ingredientInput = document.getElementById("ingredientInput");
const searchBtn = document.getElementById("searchBtn");
const resultContainer = document.getElementById("resultContainer");
const resultText = document.getElementById("resultText");
const loading = document.getElementById("loading");

searchBtn.addEventListener("click", async () => {
    const ingredients = ingredientInput.value.trim();

    if (!ingredients) {
        alert("Please enter an ingredient name!");
        return;
    }

    // UI Updates
    loading.classList.remove("hidden");
    resultContainer.classList.add("hidden");
    searchBtn.disabled = true;

    try {
        // ✨ SMART LINK: using "/api/explain" works on both Localhost and Render
        const response = await fetch("/api/explain", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ingredients }),
        });

        const data = await response.json();

        if (response.ok) {
            resultText.innerHTML = data.result;
            resultContainer.classList.remove("hidden");
        } else {
            alert("Error: " + data.error);
        }

    } catch (error) {
        console.error("Fetch error:", error);
        alert("Could not connect to the server.");
    } finally {
        loading.classList.add("hidden");
        searchBtn.disabled = false;
    }
});

// Allow pressing "Enter" key to search
ingredientInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});