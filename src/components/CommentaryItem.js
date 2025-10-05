import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

const CommentaryItem = ({ item }) => {
  const isSix = item.type === 'BOUNDARY' && item.payload.runs === 6;
  const isFour = item.type === 'BOUNDARY' && item.payload.runs === 4;
  const isWicket = item.type === 'WICKET';
  const isNormalBall = item.type === 'BALL';

  let badgeValue = '';
  let badgeStyle = {};

  if (isWicket) {
    badgeValue = 'W';
    badgeStyle = styles.wicketBadge;
  } else if (isSix) {
    badgeValue = '6';
    badgeStyle = styles.sixBadge;
  } else if (isFour) {
    badgeValue = '4';
    badgeStyle = styles.fourBadge;
  } else if (isNormalBall && item.payload.runs > 0) {
    badgeValue = `${item.payload.runs}`;
    badgeStyle = styles.runBadge;
  }

  if (item.type === 'BOUNDARY') {
    return (
      <View style={[styles.card, isSix ? styles.sixCard : styles.fourCard]}>
        <View style={styles.cardRow}>
          <View style={styles.textArea}>
            <Text style={styles.overTag}>Over {item.overTag}</Text>
            <Text
              style={[
                styles.boundaryTitle,
                isSix ? styles.sixTitle : styles.fourTitle,
              ]}
            >
              {isSix ? '💥 SIX! • +6' : '🏏 FOUR! • +4'}
            </Text>
            <Text style={styles.boundaryBody}>{item.payload.commentary}</Text>
            <Text style={styles.cardTime}>
              {new Date(item.timeStamp).toLocaleTimeString()}
            </Text>
          </View>
          <View style={[styles.badge, badgeStyle]}>
            <Text style={styles.badgeText}>{badgeValue}</Text>
          </View>
        </View>
      </View>
    );
  }

  if (item.type === 'WICKET') {
    return (
      <View style={[styles.card, styles.wicketCard]}>
        <View style={styles.cardRow}>
          <View style={styles.textArea}>
            <Text style={styles.overTag}>Over {item.overTag}</Text>
            <Text style={styles.wicketTitle}>
              ❌ WICKET • {item.payload.playerOut}
            </Text>
            <Text style={styles.wicketBody}>
              {item.payload.commentary} — {item.payload.dismissal}
            </Text>
            <Text style={styles.cardTime}>
              {new Date(item.timeStamp).toLocaleTimeString()}
            </Text>
          </View>
          <View style={[styles.badge, styles.wicketBadge]}>
            <Text style={styles.badgeText}>{badgeValue}</Text>
          </View>
        </View>
      </View>
    );
  }

  if (item.type === 'MATCH_STATUS') {
    return (
      <View style={[styles.card, styles.statusCard]}>
        <Text style={styles.statusTitle}>{item.payload.status}</Text>
        <Text style={styles.statusBody}>
          {item.payload.summary && typeof item.payload.summary === 'string'
            ? item.payload.summary
            : JSON.stringify(item.payload.summary)}
        </Text>
        <Text style={styles.cardTime}>
          {new Date(item.timeStamp).toLocaleTimeString()}
        </Text>
      </View>
    );
  }
  if (item.type === 'BALL') {
    return (
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <View style={styles.textArea}>
            <Text style={styles.overTag}>Over {item.overTag}</Text>
            <Text style={styles.cardBody}>
              {item.payload.commentary || JSON.stringify(item.payload)}
            </Text>
            <Text style={styles.cardTime}>
              {new Date(item.timeStamp).toLocaleTimeString()}
            </Text>
          </View>
          {badgeValue ? (
            <View style={[styles.badge, badgeStyle]}>
              <Text style={styles.badgeText}>{badgeValue}</Text>
            </View>
          ) : null}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.card, styles.unknownCard]}>
      <Text style={styles.unknownTitle}>Unknown Event</Text>
      <Text style={styles.cardBody}>
        {item.payload.message || 'No details available.'}
      </Text>
      <Text style={styles.cardTime}>
        {new Date(item.timestamp).toLocaleTimeString()}
      </Text>
    </View>
  );
};

export default CommentaryItem;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textArea: {
    flex: 1,
    paddingRight: 8,
  },
  overTag: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },

  fourCard: {
    borderLeftWidth: 6,
    borderLeftColor: '#2a9d8f',
    backgroundColor: '#e9f7f4',
  },
  fourTitle: { fontWeight: '700', color: '#1b6f63', fontSize: 15 },
  boundaryBody: { color: '#1a1a1a', fontStyle: 'italic' },

  sixCard: {
    borderLeftWidth: 6,
    borderLeftColor: '#f4a261',
    backgroundColor: '#fff4e6',
  },
  sixTitle: { fontWeight: '700', color: '#e76f51', fontSize: 15 },
  sixBody: { color: '#333', fontStyle: 'italic' },

  wicketCard: {
    borderLeftWidth: 6,
    borderLeftColor: '#e63946',
    backgroundColor: '#fdecea',
  },
  wicketTitle: { fontWeight: '700', color: '#b3202d', fontSize: 15 },
  wicketBody: { color: '#333', fontStyle: 'italic' },

  statusCard: {
    backgroundColor: '#f4f1ff',
    borderLeftWidth: 6,
    borderLeftColor: '#6c63ff',
  },
  statusTitle: { fontWeight: '700', color: '#4530b2', fontSize: 15 },
  statusBody: { color: '#4530b2' },

  cardBody: { color: '#333' },
  cardTime: {
    marginTop: 6,
    fontSize: 11,
    color: '#999',
  },
  unknownCard: {
    backgroundColor: '#f7bf05ff',
    borderLeftWidth: 6,
    borderLeftColor: '#4e331dff',
  },
  unknownTitle: {
    fontWeight: '700',
    color: '#4530b2',
    fontSize: 15,
  },

  badge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },

  runBadge: { backgroundColor: '#2a9d8f' },
  fourBadge: { backgroundColor: '#2a9d8f' },
  sixBadge: { backgroundColor: '#f4a261' },
  wicketBadge: { backgroundColor: '#e63946' },
});
