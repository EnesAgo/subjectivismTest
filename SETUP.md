# Setup Guide - Subjectivism Test App

## Quick Start

Follow these steps to get your app running:

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up Firebase

#### 2.1 Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or use an existing project
3. Follow the setup wizard

#### 2.2 Enable Firestore Database
1. In your Firebase project, go to **Build** → **Firestore Database**
2. Click "Create database"
3. Choose **Start in production mode** or **Test mode** (for development)
4. Select a Cloud Firestore location

#### 2.3 Get Your Firebase Configuration
1. In Firebase Console, click the gear icon ⚙️ next to "Project Overview"
2. Select **Project settings**
3. Scroll down to "Your apps" section
4. Click the **Web** icon (`</>`) to register your web app
5. Register your app with a nickname (e.g., "Subjectivism Test")
6. Copy the `firebaseConfig` object

#### 2.4 Configure Firebase in Your App

**Option A: Using Environment Variables (Recommended)**
1. Copy the example environment file:
   ```bash
   cp .env.local.example .env.local
   ```
2. Open `.env.local` and replace the placeholder values with your Firebase config:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyC...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
   NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
   ```

**Option B: Direct Configuration**
1. Open `firebase.js`
2. Replace the placeholder values in the `firebaseConfig` object:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyC...",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abcdef"
   };
   ```

### Step 3: Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app!

## Firestore Security Rules (Optional but Recommended)

If you started in production mode, update your Firestore security rules:

1. Go to **Firestore Database** → **Rules**
2. Add these rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /testResults/{document=**} {
      allow read: if true;  // Anyone can read
      allow write: if true; // Anyone can write
    }
  }
}
```

For production, you should restrict these rules appropriately.

## Testing the App

1. **Enter Your Name**: Start by entering your name on the welcome screen
2. **Answer Questions**: Go through all 10 questions
3. **View Results**: See your total score and all your answers
4. **Check Firestore**: Go to Firebase Console → Firestore Database to see the saved results

## Data Structure in Firestore

Results are saved in the `testResults` collection:

```javascript
{
  userName: "John Doe",
  totalPoints: 75,
  answers: [
    {
      questionId: 1,
      question: "How often do you prefer working in a team?",
      choice: "Often",
      points: 7
    },
    // ... 9 more answers
  ],
  timestamp: Firestore Timestamp
}
```

## Customizing Questions

Edit `questions.json` to modify the questions:

```json
{
  "id": 1,
  "question": "Your question here?",
  "choices": [
    { "text": "Option 1", "points": 10 },
    { "text": "Option 2", "points": 7 },
    { "text": "Option 3", "points": 4 },
    { "text": "Option 4", "points": 1 }
  ]
}
```

Points can be any value from 1-10.

## Troubleshooting

### Firebase Connection Error
- Check that your Firebase config is correct
- Make sure Firestore is enabled in your Firebase project
- Check browser console for specific error messages

### Page Not Loading
- Ensure all dependencies are installed: `npm install`
- Check that the dev server is running on port 3000
- Try clearing your browser cache

### Data Not Saving
- Verify your Firestore security rules allow writes
- Check the browser console for permission errors
- Ensure you're using the correct Firebase project

## Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.js       # Root layout with metadata
│   ├── page.js         # Main quiz component
│   └── globals.css     # Global styles
├── firebase.js         # Firebase configuration
├── questions.json      # 10 quiz questions
├── package.json        # Dependencies and scripts
└── .env.local          # Environment variables (create this)
```

## Support

If you encounter any issues, check:
1. Firebase Console for project status
2. Browser console for JavaScript errors
3. Terminal for server errors

