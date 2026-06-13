# Astrologer CRM

This is a simple multi-page frontend CRM project for managing astrology consultation clients.

## Tech Stack

- HTML
- CSS
- JavaScript
- LocalStorage

## Pages

### 1. Dashboard

File: `index.html`

Shows basic CRM summary:

- Total clients
- Pending consultations
- Completed consultations

### 2. Add Client

File: `add-client.html`

Used to create a new client record.

Client details include:

- Name
- Phone
- Email
- Date of birth
- Consultation service
- Consultation status
- Notes

### 3. Manage Clients

File: `manage-clients.html`

Used to manage all client records.

Features:

- View clients
- Search clients
- Change consultation status
- Delete clients

### 4. Client Details

File: `client-details.html`

Shows full information of a selected client.

## Features

- Add client
- View client list
- Search client
- View full client details
- Change consultation status
- Delete client
- Basic dashboard counts
- Data stored using LocalStorage

## How to Run

1. Download or clone the project.
2. Open `index.html` in any browser.
3. Use the navigation bar to move between pages.

## Architecture

This is a static frontend website.

The website uses multiple HTML pages and one shared CSS and JavaScript file.

Data is stored in browser LocalStorage. No backend or database is used.

## Assumptions

- This is a basic assignment project.
- Data is stored only in the browser.
- If browser storage is cleared, all records will be removed.
- No login system is implemented.
- The project is focused on basic CRM functionality.

## Future Improvements

- Add backend API
- Add database
- Add astrologer login
- Add appointment calendar
- Add payment tracking
- Add edit client feature
- Add export to CSV
- Add better validation