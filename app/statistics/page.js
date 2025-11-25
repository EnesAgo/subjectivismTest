'use client';

import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './statistics.module.css';
import Link from 'next/link';

export default function Statistics() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalParticipants: 0,
    dominanceData: [],
    averagePercentages: [],
    individualResults: []
  });

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'testResults'));
      const results = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        results.push({
          userName: data.userName,
          subjectivismPoints: data.subjectivismPoints || 0,
          objectivismPoints: data.objectivismPoints || 0,
          neutralismPoints: data.neutralismPoints || 0,
          timestamp: data.timestamp
        });
      });

      // Calculate statistics
      const totalParticipants = results.length;

      // Calculate dominance (who has the highest score)
      const dominanceCounts = {
        subjectivism: 0,
        objectivism: 0,
        neutralism: 0,
        tie: 0
      };

      let totalSubjectivism = 0;
      let totalObjectivism = 0;
      let totalNeutralism = 0;

      results.forEach(result => {
        totalSubjectivism += result.subjectivismPoints;
        totalObjectivism += result.objectivismPoints;
        totalNeutralism += result.neutralismPoints;

        const max = Math.max(
          result.subjectivismPoints,
          result.objectivismPoints,
          result.neutralismPoints
        );

        const dominantCategories = [];
        if (result.subjectivismPoints === max) dominantCategories.push('subjectivism');
        if (result.objectivismPoints === max) dominantCategories.push('objectivism');
        if (result.neutralismPoints === max) dominantCategories.push('neutralism');

        if (dominantCategories.length === 1) {
          dominanceCounts[dominantCategories[0]]++;
        } else {
          dominanceCounts.tie++;
        }
      });

      // Prepare dominance pie chart data
      const dominanceData = [
        { name: 'Objectivism Dominant', value: dominanceCounts.objectivism, color: '#2563eb' },
        { name: 'Subjectivism Dominant', value: dominanceCounts.subjectivism, color: '#f093fb' },
        { name: 'Neutralism Dominant', value: dominanceCounts.neutralism, color: '#43e97b' },
      ].filter(item => item.value > 0);

      if (dominanceCounts.tie > 0) {
        dominanceData.push({ name: 'Tie', value: dominanceCounts.tie, color: '#9ca3af' });
      }

      // Calculate average percentages
      const avgSubjectivism = totalParticipants > 0 ? totalSubjectivism / totalParticipants : 0;
      const avgObjectivism = totalParticipants > 0 ? totalObjectivism / totalParticipants : 0;
      const avgNeutralism = totalParticipants > 0 ? totalNeutralism / totalParticipants : 0;

      const averagePercentages = [
        { name: 'Objectivism', value: avgObjectivism, color: '#2563eb' },
        { name: 'Subjectivism', value: avgSubjectivism, color: '#f093fb' },
        { name: 'Neutralism', value: avgNeutralism, color: '#43e97b' }
      ];

      setStats({
        totalParticipants,
        dominanceData,
        averagePercentages,
        individualResults: results
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching statistics:', error);
      alert('Error loading statistics: ' + error.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.title}>Loading Statistics...</h1>
        </div>
      </div>
    );
  }

  if (stats.totalParticipants === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.title}>Statistics</h1>
          <p className={styles.noData}>No test results available yet. Take the test to see statistics!</p>
          <Link href="/" className={styles.backLink}>
            <button className={styles.button}>Take the Test</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Test Statistics</h1>
          <Link href="/" className={styles.backLink}>
            <button className={styles.backButton}>← Back to Test</button>
          </Link>
        </div>

        {/* Summary Cards */}
        <div className={styles.summaryCards}>
          <div className={styles.summaryCard}>
            <h3 className={styles.summaryTitle}>Total Participants</h3>
            <p className={styles.summaryValue}>{stats.totalParticipants}</p>
          </div>
          <div className={styles.summaryCard}>
            <h3 className={styles.summaryTitle}>Avg. Objectivism</h3>
            <p className={styles.summaryValue}>{stats.averagePercentages[0].value.toFixed(1)}%</p>
          </div>
          <div className={styles.summaryCard}>
            <h3 className={styles.summaryTitle}>Avg. Subjectivism</h3>
            <p className={styles.summaryValue}>{stats.averagePercentages[1].value.toFixed(1)}%</p>
          </div>
          <div className={styles.summaryCard}>
            <h3 className={styles.summaryTitle}>Avg. Neutralism</h3>
            <p className={styles.summaryValue}>{stats.averagePercentages[2].value.toFixed(1)}%</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className={styles.chartsContainer}>
          {/* Dominance Pie Chart */}
          <div className={styles.chartCard}>
            <h2 className={styles.chartTitle}>Dominant Thinking Style</h2>
            <p className={styles.chartDescription}>
              Distribution of which thinking style scored highest for each participant
            </p>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats.dominanceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {stats.dominanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Average Percentages Bar Chart */}
          <div className={styles.chartCard}>
            <h2 className={styles.chartTitle}>Average Scores Across All Participants</h2>
            <p className={styles.chartDescription}>
              Mean percentage for each thinking style
            </p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.averagePercentages}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => `${value.toFixed(1)}%`} />
                <Bar dataKey="value" fill="#2563eb">
                  {stats.averagePercentages.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Individual Results Table */}
        {/*<div className={styles.tableContainer}>*/}
        {/*  <h2 className={styles.tableTitle}>Individual Results</h2>*/}
        {/*  <div className={styles.tableWrapper}>*/}
        {/*    <table className={styles.table}>*/}
        {/*      <thead>*/}
        {/*        <tr>*/}
        {/*          <th>Name</th>*/}
        {/*          <th>Objectivism</th>*/}
        {/*          <th>Subjectivism</th>*/}
        {/*          <th>Neutralism</th>*/}
        {/*          <th>Dominant Style</th>*/}
        {/*        </tr>*/}
        {/*      </thead>*/}
        {/*      <tbody>*/}
        {/*        {stats.individualResults.map((result, index) => {*/}
        {/*          const max = Math.max(*/}
        {/*            result.subjectivismPoints,*/}
        {/*            result.objectivismPoints,*/}
        {/*            result.neutralismPoints*/}
        {/*          );*/}
        {/*          let dominant = '';*/}
        {/*          if (result.objectivismPoints === max) dominant = 'Objectivism';*/}
        {/*          else if (result.subjectivismPoints === max) dominant = 'Subjectivism';*/}
        {/*          else if (result.neutralismPoints === max) dominant = 'Neutralism';*/}

        {/*          return (*/}
        {/*            <tr key={index}>*/}
        {/*              <td>{result.userName}</td>*/}
        {/*              <td className={styles.objectivismCell}>{result.objectivismPoints}%</td>*/}
        {/*              <td className={styles.subjectivismCell}>{result.subjectivismPoints}%</td>*/}
        {/*              <td className={styles.neutralismCell}>{result.neutralismPoints}%</td>*/}
        {/*              <td className={styles.dominantCell}>{dominant}</td>*/}
        {/*            </tr>*/}
        {/*          );*/}
        {/*        })}*/}
        {/*      </tbody>*/}
        {/*    </table>*/}
        {/*  </div>*/}
        {/*</div>*/}
      </div>
    </div>
  );
}

