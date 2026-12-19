# Day 24 – Inquiry Form & Validation

## Project Name

Explore India – Smart Travel & Tourism Portal

## Objective

To implement a controlled travel inquiry form with frontend validation, custom error messages and successful submission handling using React.js.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- React.js
- React Router
- Vite
- Git and GitHub

## Topics Covered

- Controlled React Forms
- Form Validation
- Error Messages
- Submission Handling
- React useState Hook
- Event Handling
- Conditional Rendering

## Practical Tasks

- Created a travel inquiry form.
- Implemented controlled form inputs.
- Added required field validation.
- Implemented email format validation.
- Added phone number validation.
- Validated travel dates.
- Validated the number of travelers.
- Displayed field-specific error messages.
- Implemented successful form submission handling.
- Reset form fields after valid submission.
- Maintained frontend-only functionality.

## Form Fields

| Field | Validation |
|-------|------------|
| Full Name | Required, minimum 2 characters |
| Email Address | Required, valid email format |
| Phone Number | Required, exactly 10 digits |
| Destination | Required |
| Travel Date | Required, cannot be in the past |
| Number of Travelers | Positive whole number |
| Message | Required |

## State Management

| State | Purpose |
|-------|---------|
| form | Stores form input values |
| errors | Stores field-specific validation errors |
| submitted | Tracks successful form submission |

## Functions Implemented

| Function | Purpose |
|----------|---------|
| handleChange() | Updates controlled input values |
| validateForm() | Validates all form fields |
| handleSubmit() | Handles validation and submission |
| renderError() | Displays field-specific error messages |

## Form Validation Features

- Red borders for invalid input fields.
- Individual validation messages.
- Email validation using regular expressions.
- Required field checking.
- Prevention of past travel dates.
- Success notification after valid submission.
- Automatic form reset.

## Form Submission Workflow

```text
User Input
    ↓
Update Form State
    ↓
Submit Inquiry
    ↓
Validate Form
    ↓
Invalid → Display Error Messages
Valid   → Display Success Message
    ↓
Reset Form
```

## Files Updated

- src/pages/Contact.jsx
- src/styles/Contact.css

## Test Cases

| Test Case | Expected Result |
|-----------|-----------------|
| Empty form submission | Required field errors |
| Invalid email address | Email validation error |
| Invalid phone number | Phone validation error |
| Past travel date | Travel date error |
| Zero travelers | Traveler validation error |
| Valid form submission | Success message |
| Package inquiry link | Prefilled package name |

## Project Location

The existing React project is maintained in:

```text
Day21/smart-travel-portal/
```

Day24 contains the assignment documentation and README.

## How to Run

From the main internship repository:

```powershell
cd Day21/smart-travel-portal
npm install
npm run dev
```

Open:

http://localhost:5173/contact

## Production Build

```powershell
npm run build
```

## Learning Outcomes

- Understood controlled React forms.
- Practised state management using useState.
- Implemented custom form validation.
- Used regular expressions for email validation.
- Displayed validation messages using conditional rendering.
- Implemented form submission handling.
- Improved user experience through visual feedback.

## Expected Output

- Working travel inquiry form.
- Frontend input validation.
- Custom validation error messages.
- Successful demo submission notification.

## Project Scope

The application is frontend-only.

No backend or database is connected.
The inquiry form demonstrates validation and submission
handling without transmitting actual travel inquiries.

## Author

**Samiksha Vinod Gaikwad**

Technosignia Internship 2026

Java Full Stack Development