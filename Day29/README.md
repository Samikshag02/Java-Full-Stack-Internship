# Day 29 – Favorites Functionality

## Project

Explore India – Smart Travel & Tourism Portal

## Objective

Implement a persistent favorites feature using
React state, React Context and browser localStorage.

## Topics Covered

- React state
- React Context API
- useState hook
- useEffect hook
- useContext hook
- Custom React hooks
- localStorage
- Saving and retrieving frontend data
- Conditional rendering

## Tasks Completed

- Implemented Save to Favorites buttons.
- Stored favorite destination IDs in localStorage.
- Retrieved saved favorites on application startup.
- Created a centralized FavoritesProvider component.
- Shared favorites state across application pages.
- Displayed saved destinations on the Favorites page.
- Implemented removal of saved destinations.
- Handled the empty favorites state.
- Tested favorites persistence after browser refresh.

## Files Created

- src/components/FavoritesProvider.jsx

## Files Updated

- src/hooks/useFavorites.js
- src/App.jsx

## localStorage Implementation

Storage Key: travelFavorites

Example Stored Value: [1, 2]

Destination IDs are stored using JSON.stringify()
and retrieved using JSON.parse().

## Technologies Used

- React.js
- React Context API
- React Router DOM
- JavaScript
- Browser localStorage
- CSS3
- Vite

## Project Location

Day21/smart-travel-portal

## How to Run

1. Navigate to the project directory.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the Destinations page.
5. Save destinations and check the Favorites page.

## Expected Output

A functional favorites feature with synchronized
React state and persistent browser storage.

## Developed By

Samiksha Vinod Gaikwad

Technosignia Internship 2026
