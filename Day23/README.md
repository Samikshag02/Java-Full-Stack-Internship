# Day 23 – State Management, Search & Filters

## Project Name

Explore India – Smart Travel & Tourism Portal

## Objective

To implement dynamic search and filtering functionality in a React application using state management, event handling and conditional rendering.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router
- Vite
- Local JSON
- Git and GitHub

## Topics Covered

- React useState Hook
- Event Handling
- Search Functionality
- Filtering Arrays
- Conditional Rendering
- Props and Reusable Components

## Practical Tasks

- Implemented destination search by name.
- Implemented destination search by location.
- Added category-based filtering.
- Added budget-based filtering.
- Combined multiple search and filter conditions.
- Displayed the number of matching destinations.
- Added a no-results message.
- Implemented Reset Filters functionality.

## Features Implemented

### Search Functionality

Users can search for destinations using their names or locations.

### Category Filter

Destinations can be filtered by:

- Beach
- Mountains
- Heritage
- Nature

### Budget Filter

Users can filter destinations according to their maximum estimated travel budget:

- ₹10,000
- ₹15,000
- ₹20,000
- ₹25,000

### Conditional Rendering

Matching destination cards are displayed dynamically. If no destinations match, a No Destinations Found message is displayed.

### Reset Filters

Clears all search and filter values and displays every available destination.

## State Variables

| State | Purpose |
|-------|---------|
| search | Stores search input |
| category | Stores selected category |
| budget | Stores selected budget |

## JavaScript Methods Used

- filter()
- map()
- includes()
- toLowerCase()
- trim()

## Files Created

- DestinationFilters.jsx
- DestinationFilters.css

## Files Updated

- Destinations.jsx

## Project Location

The React application is maintained in:

```text
Day21/smart-travel-portal/
```

Day23 contains the assignment documentation and README.

## Test Cases

| Search | Category | Budget | Expected Result |
|--------|----------|--------|-----------------|
| Goa | All | All | Goa |
| Kerala | All | All | Munnar |
| Empty | Mountains | All | Manali, Kashmir |
| Empty | Heritage | All | Jaipur, Agra |
| Empty | All | 10000 | Agra |
| Empty | Mountains | 20000 | Manali |
| Goa | Heritage | All | No destinations found |
| Reset | All | All | All six destinations |

## How to Run

From the main internship repository, navigate to:

```powershell
cd Day21/smart-travel-portal
npm install
npm run dev
```

Open:

http://localhost:5173/destinations

## Production Build

```powershell
npm run build
```

## Learning Outcomes

- Understood React state management.
- Implemented controlled form inputs.
- Practised event handling.
- Implemented dynamic search functionality.
- Used array filtering methods.
- Understood conditional rendering.
- Combined multiple filtering conditions.
- Improved the existing travel portal functionality.

## Expected Output

- Working frontend search and filter functionality.
- Dynamic destination listing.
- Category and budget filtering.
- No-results message.
- Reset filter functionality.

## Author

**Samiksha Vinod Gaikwad**

Technosignia Internship 2026

Java Full Stack Development