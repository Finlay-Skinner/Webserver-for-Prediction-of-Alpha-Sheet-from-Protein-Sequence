# Alpha-Sheet Prediction Webserver
This project is a full-stack web application that predicts the probability a given protein sequence contains regions likely to misfold into an alpha-sheet formation.

The user is able to input a protein sequence and adjust the size of the window length (either 5, 7, or 9) and threshold (either 2%, 5%, or 10%) that they desire. The webserver will then computer the sliding window propensities and display the results through both sequence highlighting and a line graph representation.

## Features
- Protein sequence input validation
- Sliding window-based propensity calculation
- Adjustable window lengths and thresholds
- Dynamic sequence highlighting and graph display
- Interactive window selection

## Libraries and Frameworks
- Frontend: React, Chart.js, react-chartjs-2
- Backend: Node.js, Express.js
- Testing: Mocha, Chai, Supertest
- Security: Helmet

## Installation

### 1. Install frontend dependencies
cd alpha-sheet-prediction-webserver (I know...I'm sorry it's so wordy)
npm install

### 2. Install backend dependencies
cd alpha-sheet-prediction-webserver
cd backend
npm install

## Starting the Webserver

### 1. Start the frontend
on one terminal

cd alpha-sheet-prediction-webserver
npm start

### 2. Start the backend
on a second terminal

cd alpha-sheet-prediction-webserver
cd backend
node index.js

## Running the Mocha Tests
cd alpha-sheet-prediction-webserver
cd backend
npm run test:backend

## How it works
The backend computes amino acid propensities using predefined alphaR and alphaL values stored in hash maps. A sliding window is applied across the input sequence, and each window is scored based on alternating region propensities. Results are returned to the frontend for visualisation.