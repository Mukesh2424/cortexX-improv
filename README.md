# 🎤 CortexXImprov – Voice Improv Battle Host  
### Day 10 – Final Project of the Murf AI Voice Agent Challenge

CortexXImprov is a **voice-first improv game show host** that guides players through a series of wild, creative, and hilarious improv scenarios.  
It acts as the host of a fictional TV show called **IMPROV BATTLE**, reacting dynamically to the player’s performance with high energy, wit, and personality.

This is the **Day 10 (Final Day)** project of the **Murf AI Voice Agent Challenge**.

---

## 🎮 Features

### 🎤 High-Energy AI Host
- Introduces the show and explains rules  
- Sets improv scenarios each round  
- Reacts with varied tones:
  - Supportive  
  - Playfully critical  
  - Neutral or comedic  
- Never repetitive, always entertaining  

### 🔁 Multi-Round Gameplay
- Runs **3 improv rounds** by default  
- Each round includes:
  1. Scenario setup  
  2. Player’s improv performance  
  3. Host’s reaction  
- Final summary at the end  

### 🎭 Creative Scenario Generation
Examples:
- “You are a time-traveling tour guide explaining smartphones to someone from the 1800s.”  
- “You must convince a dragon to lend you their reading glasses.”  
- “You are a waiter telling a customer their soup has come alive.”  

The scenarios are fun, short, and perfect for voice-based performance.

### 🎧 Voice + Text Input
Works perfectly whether the user:
- Speaks through the microphone  
- Or types in the chat box  

### 🧠 Stateful Game Logic
Internal `improv_state` object keeps track of:
- Player name  
- Current round  
- Max rounds  
- Phase: intro → scenario → awaiting_improv → reacting → done  
- Scenarios + host reactions  

### 🛑 Early Exit Handling
If the user says:
- “Stop game”
- “End show”
- “I’m done”

The host gracefully closes the game with a short goodbye.

---

## 🛠 How It Works

### 💬 1. Intro Phase
Host welcomes the player:
> “Welcome to Improv Battle! What’s your name?”

Explains rules and starts the first round.

### 🎬 2. Scenario Phase
Host presents a fun improv setup:
> “Round 1! You are a wizard whose spell has accidentally turned your hat into a dancing turtle…”

Ends with:
> “Take it away! Start your improv.”

### 🎭 3. Performance Phase
Player improvises in character.

### 🎤 4. Reaction Phase
Host responds with:
- Praise  
- Teasing  
- Mild critique  
- Energy  

Example:
> “That was chaotic brilliance! The turtle definitely felt your emotional commitment.”

### 🏁 5. Final Summary
After all rounds:
> “Your improv style is bold, imaginative, and delightfully unpredictable. Thanks for joining Improv Battle!”

---

## 🧩 No JSON / No Code Output to User
All game state is internal.  
Outputs are **story**, **scenarios**, and **host reactions** only.

---

## 🖥 Technologies Used
- **Google AI Studio**  
- **LiveKit Voice Agent**  
- **Murf Falcon TTS**  
- Internal state machine for rounds + reactions  

---

## 🔚 Challenge Completion
This project completes the **final day** of the **10 Days of AI Voice Agents Challenge** by Murf AI.

CortexXImprov wraps up the challenge with creative gameplay, persona-driven hosting, and dynamic voice interaction.

---

## 👤 Author
**Mukesh (Anantha Mukesh)**  
AI & Voice Agent Developer  

---

## 🔗 Links
- 🎥 Demo Video: *Add your video link here*  
- 💼 LinkedIn: *Add your profile*  
- 📦 GitHub Repo: *Add your repo URL*

---

## 🏷 Hashtags
#MurfAIVoiceAgentsChallenge  
#10DaysofAIVoiceAgents  
#CortexXImprov  
#ImprovBattle  
#VoiceAI  
#AIProjects  
#MurfAI  
