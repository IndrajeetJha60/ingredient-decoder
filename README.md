🥦 Ingredient Decoded: AI-Native Health Copilot

"What does a consumer health experience look like when AI is the interface, not a feature?"

🚀 Project Overview

Ingredient Decoded is an intent-first tool designed to help consumers instantly understand complex food labels at the moment of decision.

Unlike traditional search engines that provide raw chemical data or long articles, this tool acts as a "Health Copilot." It infers user intent to provide:

Instant Identification: What is this chemical?

Reasoning: Why is it used in my food?

Health Impact: Should I be concerned? (e.g., hyperactivity, allergies).

⚠️ Technical Note: Simulated Reasoning Engine

Per the "Scope Guidance" (Page 5) of the Problem Statement:

"Teams are encouraged to use simulated, partial, or constrained data sources... The experience matters more than the data pipeline."

To ensure maximum stability and zero latency during the hackathon assessment, this prototype utilizes a Constraint-Based Simulated Data Source (a local JSON reasoning dictionary) instead of live LLM API calls.

This approach:

Simulates the exact output structure of a Gemini 1.5 Flash prompt.

Eliminates API rate limits and network errors during the demo.

Demonstrates the "AI-Native Flow" (Input -> Inference -> Reasoning) reliably.

🛠️ How It Works

User Input: The user enters a complex ingredient (e.g., "Red 40").

Intent Inference: The system matches the term against the reasoning engine.

Copilot Output: Instead of a generic definition, it returns a structured breakdown of Function vs. Concern, minimizing cognitive load.

💻 How to Run Locally

Prerequisites

Node.js installed.

Steps

Clone the repository.

Navigate to the backend folder:

cd backend


Install dependencies:

npm install


Start the server:

node server.js


The server will start on port 5001.

Open your browser to: http://localhost:5001

🏗️ Tech Stack

Frontend: HTML5, CSS3, Vanilla JavaScript (Intent-first UI).

Backend: Node.js, Express.

Data: JSON-based Reasoning Dictionary (Simulated AI).