# Day 21 – Smart Travel & Tourism Portal

## Project Name

Explore India – Smart Travel & Tourism Portal

## Objective

To develop a responsive frontend travel and tourism website using React.js that enables users to explore Indian destinations, browse tour packages, save favorite destinations and submit travel inquiries.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- React.js
- Vite
- React Router DOM
- JSON
- localStorage
- Git and GitHub

## Topics Covered

- Project requirements and analysis
- React project setup
- Folder structure
- Reusable components
- Page layout planning
- React Router
- Responsive web design

## Project Features

### Home Page

- Attractive travel hero banner.
- Popular Indian destination cards.
- Navigation buttons.
- Travel information and features.

### Destinations Page

- Display six Indian tourist destinations.
- Individual destination details.
- Popular attractions.
- Best time to visit.
- Travel activities.
- Save destinations to Favorites.

### Tour Packages Page

- Display sample tour packages.
- Illustrative package prices in Indian rupees.
- Travel duration and package inclusions.
- Expandable package details.
- Inquiry navigation.

### Favorites Page

- Save favorite destinations.
- View saved destination details.
- Remove destinations from Favorites.
- Store favorites using localStorage.

### Contact Us Page

- Travel inquiry form.
- Name, email and phone number validation.
- Destination and package selection.
- Travel date and number of travelers.
- Automatically prefilled package information.
- Demo submission confirmation.

### Reusable Components

- Responsive Header.
- Mobile navigation menu.
- Footer with quick links.
- Active navigation link styling.

## Project Structure

```text
Day21/
├── smart-travel-portal/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.jpeg
│   │   │   ├── goa.jpeg
│   │   │   ├── manali.jpeg
│   │   │   ├── jaipur.jpeg
│   │   │   ├── kerala.jpeg
│   │   │   ├── kashmir.jpeg
│   │   │   └── agra.jpeg
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Destinations.jsx
│   │   │   ├── Packages.jsx
│   │   │   ├── Favorites.jsx
│   │   │   └── Contact.jsx
│   │   ├── data/
│   │   │   ├── destinations.json
│   │   │   └── packages.json
│   │   ├── hooks/
│   │   │   └── useFavorites.js
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   ├── Header.css
│   │   │   ├── Footer.css
│   │   │   ├── Home.css
│   │   │   ├── Destinations.css
│   │   │   ├── Packages.css
│   │   │   ├── Favorites.css
│   │   │   └── Contact.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── Java_Full_Stack_Development_Day_21.pdf
└── README.md
```

## Tourist Destinations

- Goa
- Manali
- Jaipur
- Munnar
- Kashmir
- Agra

## Application Routes

| Route | Page |
|-------|------|
| / | Home |
| /destinations | Destinations |
| /destinations?id=1 | Individual destination details |
| /packages | Tour Packages |
| /favorites | Favorite Destinations |
| /contact | Travel Inquiry Form |

## How to Run the Project

Navigate to the React project folder:

```powershell
cd smart-travel-portal
```

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Open the application:

http://localhost:5173

## Production Build

```powershell
npm run build
```

## Learning Outcomes

- Understood React project setup using Vite.
- Created reusable React components.
- Implemented navigation using React Router.
- Displayed dynamic data using local JSON files.
- Practised responsive webpage design.
- Implemented React hooks and state management.
- Used localStorage to save favorite destinations.
- Implemented form validation and event handling.

## Project Scope

This is a frontend-only application that uses local JSON
data and localStorage.

No backend API or database is required. Tour package
prices are illustrative, and the inquiry form does not
send real messages or make bookings.

## Future Improvements

- Destination search and category filters.
- Additional tourist destinations and tour packages.

## Author

**Samiksha Vinod Gaikwad**

Technosignia Internship 2026

Java Full Stack Development