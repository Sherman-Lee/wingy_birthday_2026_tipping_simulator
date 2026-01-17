# Restaurant Tipping Screen Simulator

## Overview
A mobile-first web application that simulates a restaurant tipping screen with interactive buttons and navigation between pages.

## Core Features

### Home Page
- Display the title "Leave a birthday dinner tip?" at the top of the page
- Display 4 large blue buttons in a centered 2x2 grid layout below the title
- First 3 buttons are visible on load with labels: "18%", "20%", "22%"
- Fourth button labeled "Mystery %" is initially hidden on every app load/reload
- The "Mystery %" button visibility state must reset to hidden on every new app session
- After clicking any of the first 3 buttons, the "Mystery %" button becomes visible and remains visible throughout the current session
- The Mystery % button visibility state must persist during navigation between pages within the same session
- All buttons should be large and touch-friendly for mobile devices

### Navigation Flow
- Clicking "18%", "20%", or "22%" buttons navigates to a "Try Again" page
- Clicking "Mystery %" button navigates to a YouTube video page

### Try Again Page
- Contains a single button labeled "Sorry please try again <3"
- Clicking this button navigates back to the home page

### YouTube Video Page
- Embeds the YouTube video from: https://www.youtube.com/embed/SthQjgdqG1s?si=ewZ6R7Ob7dejbm9y
- Video should be responsive and properly sized for mobile viewing

## Technical Requirements
- Mobile-first responsive design
- Large, touch-friendly buttons optimized for mobile devices
- Smooth navigation between pages
- Session-persistent state management to track when first 3 buttons have been clicked (to show Mystery % button)
- Mystery % button visibility must reset to hidden on every app load/reload but persist during navigation within the same session
- YouTube video embedding functionality
- Browser tab title must be set to "Wingy Birthday 2026 Tipping Screen Simulator"

## User Interface
- Clean, simple design focused on large interactive elements
- Blue colored buttons as specified
- Centered layout for optimal mobile experience
- English language throughout the application

## Data Storage
No backend data storage is required for this application. All state (button visibility) is managed in the frontend only with session persistence and resets on each app load.
