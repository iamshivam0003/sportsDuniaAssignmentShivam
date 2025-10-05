import { View, Text, FlatList, StyleSheet } from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  startMatch,
  processEvent,
  startSecondInnings,
  finishMatch,
} from '../redux/slices/matchSlice';
import { mkEvent } from '../utils/utilityFuctions';
import {
  INNINGS_OVERS,
  MAX_WICKETS,
  INNINGS_BREAK_MS,
} from '../utils/Constants';
import MatchHeader from '../components/MatchHeader';
import CommentaryFeed from '../components/CommentaryFeed';
const Home = () => {
  const dispatch = useDispatch();
  const matchStatus = useSelector(state => state.match.matchStatus);
  const currentInnings = useSelector(state => state.match.currentInnings);
  const teamState = useSelector(state =>
    currentInnings === 1 ? state.match.teamA : state.match.teamB,
  );
  const timeoutRef = useRef(null);
  const generatorRef = useRef(null);
  useEffect(() => {
    dispatch(startMatch());
  }, []);

  useEffect(() => {
    if (matchStatus === 'INNINGS_1' || matchStatus === 'INNINGS_2') {
      if (generatorRef.current) return;
      generatorRef.current = setInterval(() => {
        const r = Math.random();
        let ev;
        if (r < 0.2) {
          const wicketMethods = ['Caught', 'LBW', 'Bowled'];
          const wicket =
            wicketMethods[Math.floor(Math.random() * wicketMethods.length)];
          ev = mkEvent('WICKET', {
            playerOut: teamState.batsmen[0] || 'Batsman',
            dismissal: wicket,
            commentary: 'Big appeal and he is gone!',
          });
        } else if (r < 0.55) {
          const runs = Math.random() < 0.3 ? 6 : 4;
          ev = mkEvent('BOUNDARY', {
            runs,
            commentary:
              runs === 6 ? 'SIX! Over the ropes!' : 'Crashes to the boundary!',
          });
        } else if (r < 0.99) {
          const choices = [0, 1, 2, 3];
          const runs = choices[Math.floor(Math.random() * choices.length)];
          ev = mkEvent('BALL', {
            runs,
            commentary: runs === 0 ? 'Dot ball.' : `Pushed for ${runs} run(s).`,
          });
        } else {
          ev = mkEvent('UNKNOWN_EVENT', {
            message: 'Some unknown event occured.',
          });
        }
        dispatch(processEvent(ev));
      }, 2000);
    }

    return () => {
      if (generatorRef.current) {
        clearInterval(generatorRef.current);
        generatorRef.current = null;
      }
    };
  }, [matchStatus, currentInnings, teamState]);

  useEffect(() => {
    if (matchStatus === 'BREAK') {
      if (currentInnings === 1) {
        timeoutRef.current = setTimeout(() => {
          dispatch(startSecondInnings());
        }, INNINGS_BREAK_MS);
      } else if (currentInnings === 2) {
        dispatch(finishMatch());
      }
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [matchStatus, currentInnings]);

  return (
    <View style={styles.container}>
      {matchStatus == 'FINISHED' ? null : <MatchHeader />}
      <CommentaryFeed />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
