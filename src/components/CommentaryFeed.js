import { View, Text, StyleSheet, FlatList } from 'react-native';
import React from 'react';
import CommentaryItem from './CommentaryItem';
import { useSelector } from 'react-redux';
function CommentaryFeed() {
  const match = useSelector(state => state.match);
  const commentary = useSelector(state => state.match.commentary);
  const matchStatus = useSelector(state => state.match.matchStatus);
  const summary = useSelector(state => state.match.summary);

  return (
    <View style={styles.feedContainer}>
      {matchStatus === 'FINISHED' && summary && (
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Match Summary</Text>
          <Text style={styles.summaryText}>{`Team A : ${match.teamA.runs}/${
            match.teamA.wickets
          } (${Math.floor(match.teamA.balls / 6)}.${
            match.teamA.balls % 6
          })`}</Text>
          <Text style={styles.summaryText}>{`Team B : ${match.teamB.runs}/${
            match.teamB.wickets
          } (${Math.floor(match.teamB.balls / 6)}.${
            match.teamB.balls % 6
          })`}</Text>
          <Text style={styles.summaryFinalText}>{summary}</Text>
        </View>
      )}

      <FlatList
        data={commentary}
        keyExtractor={i => String(i.id)}
        renderItem={({ item }) => <CommentaryItem item={item} />}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
}

export default CommentaryFeed;

const styles = StyleSheet.create({
  feedContainer: { flex: 1, paddingHorizontal: 10, paddingTop: 8 },
  summaryBox: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  summaryTitle: { fontWeight: '800', fontSize: 18, marginBottom: 5 },
  summaryText: { fontSize: 14, color: '#333', marginVertical: 7 },
  summaryFinalText: {
    fontSize: 20,
    color: '#1483d8ff',
    fontWeight: '700',
  },
});
