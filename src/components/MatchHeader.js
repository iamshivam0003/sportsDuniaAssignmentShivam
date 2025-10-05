import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
const MatchHeader = () => {
  const match = useSelector(state => state.match);
  const battingTeam = match.currentInnings === 1 ? match.teamA : match.teamB;
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>T20 Live Commentary</Text>
      <Text style={styles.headerSubtitle}>
        {match.matchStatus.replace('_', ' ')} — {battingTeam.name} batting
      </Text>
      <View style={styles.scoreRow}>
        <Text style={styles.scoreText}>
          {match.teamA.name}: {match.teamA.runs}/{match.teamA.wickets} (
          {Math.floor(match.teamA.balls / 6)}.{match.teamA.balls % 6})
        </Text>
        <Text style={styles.scoreText}>
          {match.teamB.name}: {match.teamB.runs}/{match.teamB.wickets} (
          {Math.floor(match.teamB.balls / 6)}.{match.teamB.balls % 6})
        </Text>
      </View>
    </View>
  );
};

export default MatchHeader;

const styles = StyleSheet.create({
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#ece4e4ff',
  },
  headerTitle: { fontSize: 20, fontWeight: '700' },
  headerSubtitle: { fontSize: 14, color: '#646060ff', marginTop: 4 },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  scoreText: { fontSize: 13, color: '#343333ff' },
});
