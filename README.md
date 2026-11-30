
# AwaazSetu

### Your Voice. Your Right. Your Resolution.

AwaazSetu is a multilingual, voice-first civic grievance prototype designed to make reporting and tracking everyday civic problems easier.

## The Problem

Many citizens find lengthy online complaint forms difficult to use. Language barriers, typing difficulties and complicated processes can discourage people from reporting local problems.

## Our Solution

AwaazSetu lets citizens describe civic problems using their voice or by typing. It organises the description into an editable complaint record and provides a demo complaint ID for tracking.

## Main Features

- Voice input using browser speech recognition.
- Hindi and Indian English language options.
- Text input as an alternative to voice.
- Automatic demo categorisation of complaints.
- Extraction of possible location and duration details.
- Editable complaint information.
- Demo complaint registration and ID generation.
- Complaint tracking.
- Simulated status updates.

## Technology

- HTML
- CSS
- JavaScript
- Browser Web Speech API
- Browser localStorage
- Python HTTP server for Docker

## Run Locally

Open the project in Visual Studio Code and use Live Server.

## Run With Docker

Install Docker Desktop, open a terminal in the project folder, and run:

    docker compose up --build

Open:

    http://localhost:3000

To stop the application:

    docker compose down

## Limitations

This is a prototype for demonstration purposes.

- Complaints are not submitted to government departments.
- Complaint data is stored locally in the browser.
- Complaint categorisation uses simple keyword rules, not a live AI model.
- Status updates are simulated.
- Speech recognition depends on browser support and permissions.

## Privacy and Demo Notice

Do not enter sensitive personal information. This prototype does not provide an official government complaint service.

## Project Track

Civic Services — India Runs on Voice, Scaler × Wispr Flow Hackathon.
