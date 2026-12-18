# Day 22 – React Components & Props

## Project Name

Explore India – Smart Travel & Tourism Portal

## Objective

To understand reusable React components, props, component composition and dynamic list rendering by improving the existing travel and tourism portal.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- JSON
- Git and GitHub

## Topics Covered

- Reusable Components
- Props
- Component Composition
- List Rendering using map()

## Practical Tasks

- Created a reusable DestinationCard component.
- Created a DestinationList component.
- Updated local JSON destination data.
- Added estimated destination prices.
- Displayed destination images, names, locations and descriptions.
- Created a reusable TourPackageCard component.
- Implemented component communication using props.
- Rendered destination and package lists using map().
- Preserved existing Favorites and inquiry functionality.

## Components Created

| Component | Description |
|-----------|-------------|
| DestinationCard.jsx | Displays individual destination information |
| DestinationList.jsx | Renders multiple destination cards |
| TourPackageCard.jsx | Displays individual tour package information |

## Props Used

| Prop | Purpose |
|------|---------|
| destination | Passes destination information |
| destinations | Passes the destination array |
| isFavorite | Represents or checks favorite status |
| onToggleFavorite | Handles saving or removing favorites |
| tour | Passes tour package information |

## Component Composition

```text
Destinations.jsx
└── DestinationList.jsx
    └── DestinationCard.jsx

Packages.jsx
└── TourPackageCard.jsx
```

## Destination Information

Each destination card displays:

- Destination name
- Destination image
- Location
- Category
- Short description
- Estimated price
- View Details button
- Save to Favorites button

## Tour Package Information

Each tour package card displays:

- Package name
- Destination
- Image
- Travel duration
- Estimated price
- Package inclusions
- View Package Details
- Inquiry link

## Files Created

- DestinationCard.jsx
- DestinationList.jsx
- TourPackageCard.jsx
- destinationImages.js

## Files Updated

- destinations.json
- Destinations.jsx
- Packages.jsx
- Destinations.css

## Project Location

The source code is maintained in the existing React project:

```text
Day21/smart-travel-portal/
```

Day22 contains assignment documentation and README.

## How to Run

From the main internship repository:

```powershell
cd Day21/smart-travel-portal
npm install
npm run dev
```

Open:

http://localhost:5173

## Learning Outcomes

- Understood reusable React components.
- Learned how to pass data through props.
- Practised parent-child component communication.
- Implemented component composition.
- Rendered dynamic lists using map().
- Used local JSON data in React applications.
- Improved code reusability and maintainability.

## Expected Output

- Destination listing page displaying local JSON data.
- Reusable destination components.
- Reusable tour package components.
- Dynamic rendering using props and map().

## Author

**Samiksha Vinod Gaikwad**

Technosignia Internship 2026

Java Full Stack Development