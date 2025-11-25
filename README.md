# Subjectivism Test App

A Next.js application for assessing philosophical positions on Subjectivism vs Objectivism vs Neutralism with Firebase Firestore integration.

## About

This test evaluates your philosophical stance across three categories:
- **Subjectivism**: Believes truth, values, and meaning are relative to individual perspective
- **Objectivism**: Believes in universal truths and objective reality independent of perception
- **Neutralism**: Believes in a balance between subjective and objective perspectives

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Firebase
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable Firestore Database in your Firebase project
4. Get your Firebase configuration from Project Settings > General > Your apps > SDK setup and configuration
5. Update the `firebase.js` file with your Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **User Registration**: Users enter their name before starting the test
- **10 Philosophical Questions**: Each question has 3 choices representing different philosophical positions
- **Category Tracking**: Tracks points for:
  - Subjectivism (10 points per subjective answer)
  - Objectivism (10 points per objective answer)
  - Neutralism (10 points per neutral answer)
- **Firestore Integration**: All results are saved to Firebase Firestore including:
  - User name
  - All answers (question, choice, category, and points for each)
  - Points per category (subjectivism, objectivism, neutralism)
  - Timestamp
- **Results Display**: Shows breakdown of points in each philosophical category

## Project Structure

```
├── app/
│   ├── layout.js       # Root layout
│   ├── page.js         # Main quiz component
│   └── globals.css     # Global styles
├── firebase.js         # Firebase configuration
├── questions.json      # 10 quiz questions
└── package.json        # Dependencies
```

## Firestore Data Structure

Data is saved to the `testResults` collection with the following structure:

```javascript
{
  userName: "John Doe",
  subjectivismPoints: 40,
  objectivismPoints: 30,
  neutralismPoints: 30,
  answers: [
    {
      questionId: 1,
      question: "Is beauty in the eye of the beholder?",
      choice: "Yes, beauty is entirely subjective and depends on personal taste",
      category: "subjectivism",
      points: 10
    },
    // ... more answers
  ],
  timestamp: Firestore Timestamp
}
```

## Customization

### Editing Questions
Edit the `questions.json` file to customize questions and choices. Each question should have:
- `id`: Unique identifier
- `question`: Question text
- `choices`: Array of 3 choices, each with:
  - `text`: The choice text
  - `category`: One of "subjectivism", "objectivism", or "neutralism"
  - `points`: Point value (typically 10 for each)

## Building for Production

```bash
npm run build
npm start
```

