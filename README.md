# Bino Buddy 🤖📱

**Bino Buddy** is a web companion designed to increase awareness and engagement for the Bino WhatsApp search service. It serves as a landing page, a demo showcase, and a utility tool for users to generate "deep links" into the search bot.

## 🚀 Features

### 1. Interactive Chat Simulation
A realistic, animated phone interface on the homepage shows exactly how Bino works. It simulates a conversation ("Where is the best coffee?") to instantly demonstrate value to new visitors without them needing to install anything or open WhatsApp immediately.

### 2. Search Link Generator
Users can type a search query (e.g., "Flight to Paris" or "Python tutorials") on the website, and Bino Buddy generates a unique `wa.me` link. When clicked, this link opens WhatsApp with that specific message pre-filled, ready to send to Bino.

### 3. QR Code Creator
Automatically generates QR codes for specific search queries. You can print these out (e.g., "Scan to find the menu" for a restaurant usage case) to drive offline traffic to the Bino bot.

## 🛠️ Setup & Customization

1. **Open the Project:**
   Simply open `index.html` in any modern web browser to see it in action.

2. **Configure Your Number:**
   To make this work with your actual Bino bot instance, you need to update the phone number.
   
   - Open `js/app.js`
   - Find the line `const BINO_NUMBER = "15550123456";`
   - Replace `"15550123456"` with your actual WhatsApp business number (international format, no `+`).

3. **Customize the Demo:**
   You can change the scripted conversation in the demo to highlight different features of Bino.
   - Open `js/app.js`
   - Edit the `messages` array to change the text or order of the simulated chat.

## 🎨 Creative Uses

- **Social Media:** Share generated links for trending topics like "Latest Tech News" directly on Twitter/X, sending users straight to a Bino search result.
- **Physical Stickers:** Print the generated QR codes for specific locations or events (e.g., "Scan for event schedule").
