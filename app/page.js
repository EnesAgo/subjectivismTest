'use client';

import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import questionsData from '../questions.json';
import profilesData from '../profiles.json';
import styles from './page.module.css';
import Link from 'next/link';

export default function Home() {
  const [step, setStep] = useState('name'); // 'name', 'quiz', 'complete'
  const [userName, setUserName] = useState('');
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (userName.trim()) {
      setStep('quiz');
    }
  };

  const handleAnswer = (questionId, choiceIndex) => {
    const question = questionsData.find(q => q.id === questionId);
    const selectedChoice = question.choices[choiceIndex];

    setAnswers({
      ...answers,
      [questionId]: {
        questionId: question.id,
        question: question.question,
        choice: selectedChoice.text,
        category: selectedChoice.category,
        points: selectedChoice.points
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if all questions are answered
    if (Object.keys(answers).length !== questionsData.length) {
      alert('Please answer all questions before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      const answersArray = Object.values(answers);

      // Calculate scores for each category
      const scores = answersArray.reduce((acc, answer) => {
        acc[answer.category] = (acc[answer.category] || 0) + answer.points;
        return acc;
      }, {});

      await addDoc(collection(db, 'testResults'), {
        userName: userName,
        answers: answersArray,
        subjectivismPoints: scores.subjectivism || 0,
        objectivismPoints: scores.objectivism || 0,
        neutralismPoints: scores.neutralism || 0,
        timestamp: new Date()
      });

      setStep('complete');
    } catch (error) {
      console.error('Error saving to Firestore:', error);
      alert('Error saving results: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const restartQuiz = () => {
    setStep('name');
    setUserName('');
    setAnswers({});
  };

  if (step === 'name') {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.title}>Subjectivism Test</h1>
          <form onSubmit={handleNameSubmit} className={styles.form}>
            <label className={styles.label}>
              Please enter your name:
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className={styles.input}
                placeholder="Your name"
                required
              />
            </label>
            <button type="submit" className={styles.button}>
              Start Quiz
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (step === 'quiz') {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.title}>Answer All Questions</h1>
          <p className={styles.userName}>Test taker: {userName}</p>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.questionsContainer}>
              {questionsData.map((question, questionIndex) => (
                <div key={question.id} className={styles.questionBlock}>
                  <h3 className={styles.questionNumber}>
                    Question {questionIndex + 1} of {questionsData.length}
                  </h3>
                  <p className={styles.questionText}>{question.question}</p>
                  <div className={styles.choicesContainer}>
                    {question.choices.map((choice, choiceIndex) => {
                      const isSelected = answers[question.id]?.choice === choice.text;
                      return (
                        <label
                          key={choiceIndex}
                          className={`${styles.choiceLabel} ${isSelected ? styles.choiceLabelSelected : ''}`}
                        >
                          <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={choiceIndex}
                            checked={isSelected}
                            onChange={() => handleAnswer(question.id, choiceIndex)}
                            className={styles.radioInput}
                            required
                          />
                          <span className={styles.choiceText}>{choice.text}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.submitContainer}>
              <p className={styles.progressText}>
                {Object.keys(answers).length} of {questionsData.length} questions answered
              </p>
              <button
                type="submit"
                className={styles.button}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Test'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Function to get profile description based on percentage
  const getProfileDescription = (category, percentage) => {
    // Round to nearest 10
    const roundedPercent = Math.round(percentage / 10) * 10;
    // Ensure at least 10%
    const key = Math.max(10, roundedPercent).toString();
    return profilesData[category][key] || profilesData[category]["10"];
  };

  if (step === 'complete') {
    const answersArray = Object.values(answers);

    // Calculate scores for each category
    const scores = answersArray.reduce((acc, answer) => {
      acc[answer.category] = (acc[answer.category] || 0) + answer.points;
      return acc;
    }, {});

    const subjectivismPoints = scores.subjectivism || 0;
    const objectivismPoints = scores.objectivism || 0;
    const neutralismPoints = scores.neutralism || 0;

    // Calculate percentages for progress bars
    const total = 100; // Total possible points
    const subjectivismPercent = (subjectivismPoints / total) * 100;
    const objectivismPercent = (objectivismPoints / total) * 100;
    const neutralismPercent = (neutralismPoints / total) * 100;

    // Get profile descriptions
    const subjectivismProfile = getProfileDescription('subjectivism', subjectivismPercent);
    const objectivismProfile = getProfileDescription('objectivism', objectivismPercent);
    const neutralismProfile = getProfileDescription('neutralism', neutralismPercent);

    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.title}>Test Complete!</h1>
          <p className={styles.completeName}>Thank you, {userName}!</p>

          <div className={styles.scoresContainer}>
            <h2 className={styles.scoresTitle}>Your Philosophical Profile</h2>

            {/* Subjectivism Progress Bar */}
            <div className={styles.progressBarContainer}>
              <div className={styles.progressBarHeader}>
                <span className={styles.progressLabel}>Subjectivism</span>
                <span className={styles.progressPoints}>{subjectivismPoints} points</span>
              </div>
              <div className={styles.progressBarBackground}>
                <div
                  className={`${styles.progressBarFill} ${styles.progressBarSubjectivism}`}
                  style={{ width: `${subjectivismPercent}%` }}
                >
                  <span className={styles.progressBarText}>{subjectivismPercent}%</span>
                </div>
              </div>
              <p className={styles.profileDescription}>{subjectivismProfile}</p>
            </div>

            {/* Objectivism Progress Bar */}
            <div className={styles.progressBarContainer}>
              <div className={styles.progressBarHeader}>
                <span className={styles.progressLabel}>Objectivism</span>
                <span className={styles.progressPoints}>{objectivismPoints} points</span>
              </div>
              <div className={styles.progressBarBackground}>
                <div
                  className={`${styles.progressBarFill} ${styles.progressBarObjectivism}`}
                  style={{ width: `${objectivismPercent}%` }}
                >
                  <span className={styles.progressBarText}>{objectivismPercent}%</span>
                </div>
              </div>
              <p className={styles.profileDescription}>{objectivismProfile}</p>
            </div>

            {/* Neutralism Progress Bar */}
            <div className={styles.progressBarContainer}>
              <div className={styles.progressBarHeader}>
                <span className={styles.progressLabel}>Neutralism</span>
                <span className={styles.progressPoints}>{neutralismPoints} points</span>
              </div>
              <div className={styles.progressBarBackground}>
                <div
                  className={`${styles.progressBarFill} ${styles.progressBarNeutralism}`}
                  style={{ width: `${neutralismPercent}%` }}
                >
                  <span className={styles.progressBarText}>{neutralismPercent}%</span>
                </div>
              </div>
              <p className={styles.profileDescription}>{neutralismProfile}</p>
            </div>
          </div>

          <div className={styles.answersContainer}>
            <h3 className={styles.answersTitle}>Your Answers:</h3>
            {answersArray.map((answer, index) => (
              <div key={index} className={styles.answerItem}>
                <p className={styles.answerQuestion}>
                  <strong>Q{index + 1}:</strong> {answer.question}
                </p>
                <p className={styles.answerChoice}>
                  <strong>Answer:</strong> {answer.choice}
                </p>
                <p className={styles.answerCategory}>
                  <strong>Category:</strong> {answer.category.charAt(0).toUpperCase() + answer.category.slice(1)} ({answer.points} points)
                </p>
              </div>
            ))}
          </div>
          <div className={styles.buttonsContainer}>
            <button onClick={restartQuiz} className={styles.button}>
              Take Another Test
            </button>
          </div>
        </div>
      </div>
    );
  }
}


