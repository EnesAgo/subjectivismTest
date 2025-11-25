# Quick Reference - Subjectivism Test App

## 🚀 Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `app/page.js` | Main quiz component with all logic |
| `firebase.js` | Firebase configuration and initialization |
| `questions.json` | 10 quiz questions and answers |
| `app/layout.js` | App layout and metadata |
| `app/globals.css` | Global styles |

## 🔥 Firebase Setup Checklist

- [ ] Create Firebase project
- [ ] Enable Firestore Database
- [ ] Get Firebase config from Project Settings
- [ ] Create `.env.local` file (copy from `.env.local.example`)
- [ ] Add your Firebase credentials to `.env.local` OR directly in `firebase.js`
- [ ] Update Firestore security rules (optional)

## 📊 How It Works

1. **User enters name** → Stored in state
2. **User answers 10 questions** → Each answer saves choice and points
3. **After last question** → All data saved to Firestore in `testResults` collection
4. **Results displayed** → Shows total points and all answers
5. **Option to restart** → Resets state and starts over

## 💾 Firestore Data Structure

```javascript
Collection: testResults
Document: {
  userName: string,
  totalPoints: number,
  answers: [
    {
      questionId: number,
      question: string,
      choice: string,
      points: number
    }
  ],
  timestamp: Firestore Timestamp
}
```

## 🎨 Customization

### Change Questions
Edit `questions.json` - each question needs:
- `id`: unique number
- `question`: question text
- `choices`: array of 4 objects with `text` and `points` (1-10)

### Change Styling
Edit styles in `app/page.js` (inline styles object) or add to `app/globals.css`

### Change Colors
Look for these values in `app/page.js`:
- Primary color: `#0070f3`
- Background: `#f5f5f5`
- Card background: `white`

## 🔍 Viewing Results in Firebase

1. Go to Firebase Console
2. Select your project
3. Navigate to Firestore Database
4. Click on `testResults` collection
5. View all submitted test results

## 📱 Features

✅ Name registration before quiz  
✅ 10 questions with 4 choices each  
✅ Points per choice (1, 4, 7, or 10)  
✅ Progress indicator  
✅ Total score calculation  
✅ Firestore integration  
✅ Complete results display  
✅ Ability to retake test  
✅ Responsive design  

## 🌐 URLs

- Development: http://localhost:3000
- After deployment: Your deployment URL

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Firebase error | Check config in `firebase.js` or `.env.local` |
| Port 3000 in use | Kill process: `lsof -ti:3000 \| xargs kill -9` |
| Module not found | Run `npm install` |
| Can't save to Firestore | Check security rules in Firebase Console |

