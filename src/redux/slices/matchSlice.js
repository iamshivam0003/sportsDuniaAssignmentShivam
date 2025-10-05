import { createSlice } from '@reduxjs/toolkit';
import { mkEvent } from '../../utils/utilityFuctions';
import {
  INNINGS_OVERS,
  MAX_WICKETS,
  INNINGS_BREAK_MS,
} from '../../utils/Constants';

const initialState = {
  currentInnings: 1,
  teamA: {
    name: 'Team A',
    runs: 0,
    wickets: 0,
    balls: 0,
    overs: 0,
    batsmen: [
      'R. Sharma',
      'V. Kohli',
      'S. Dhawan',
      'KL Rahul',
      'MS Dhoni',
      'H. Pandya',
      'R. Jadeja',
      'B. Kumar',
      'Y. Chahal',
      'M. Shami',
      'J. Bumrah',
    ],
  },
  teamB: {
    name: 'Team B',
    runs: 0,
    wickets: 0,
    balls: 0,
    overs: 0,
    batsmen: [
      'J. Root',
      'S. Smith',
      'D. Warner',
      'A. Finch',
      'B. Stokes',
      'G. Maxwell',
      'J. Buttler',
      'P. Cummins',
      'M. Starc',
      'A. Rashid',
      'T. Boult',
    ],
  },
  commentary: [],
  matchStatus: 'NOT_STARTED',
  summary: null,
};

const matchSlice = createSlice({
  name: 'match',
  initialState,
  reducers: {
    startMatch(state) {
      state.matchStatus = 'INNINGS_1';
      state.currentInnings = 1;
      state.commentary = [
        mkEvent('MATCH_STATUS', {
          status: 'Innings 1 Start',
          summary: `${state.teamA.name} batting`,
        }),
      ];
    },
    processEvent(state, action) {
      const ev = action.payload;
      const battingTeamKey = state.currentInnings === 1 ? 'teamA' : 'teamB';
      const team = state[battingTeamKey];
      switch (ev.type) {
        case 'BALL': {
          const runs = ev.payload.runs || 0;
          team.runs += runs;
          team.balls += 1;

          break;
        }
        case 'BOUNDARY': {
          const runs = ev.payload.runs || 4;
          team.runs += runs;
          team.balls += 1;

          break;
        }
        case 'WICKET': {
          team.wickets += 1;
          team.balls += 1;

          if (team.batsmen.length > 0) team.batsmen.shift();
          break;
        }
        default: {
          team.overs = Math.floor(team.balls / 6) + (team.balls % 6) / 10;
          const overTag = `${Math.floor(
            team.balls % 6 == 0 ? team.balls / 6 - 1 : team.balls / 6,
          )}.${team.balls % 6 == 0 ? 6 : team.balls % 6}`;

          state.commentary.unshift({
            id: ev.id,
            type: ev.type,
            payload: ev.payload,
            overTag,
            timestamp: Date.now(),
          });
          return;
        }
      }

      team.overs = Math.floor(team.balls / 6) + (team.balls % 6) / 10;
      const overTag = `${Math.floor(
        team.balls % 6 == 0 ? team.balls / 6 - 1 : team.balls / 6,
      )}.${team.balls % 6 == 0 ? 6 : team.balls % 6}`;
      const commentaryEvent = {
        ...ev,
        overTag,
      };
      state.commentary.unshift(commentaryEvent);

      if (
        team.overs >= INNINGS_OVERS ||
        team.wickets >= MAX_WICKETS ||
        state.teamB.runs > state.teamA.runs
      ) {
        const summaryMsg = `${team.name} finishes on ${team.runs}/${
          team.wickets
        } after ${Math.floor(team.balls / 6)}.${team.balls % 6} overs`;
        state.commentary.unshift(
          mkEvent('MATCH_STATUS', {
            status: `${
              state.currentInnings == 1
                ? '1st Innings Finished. 2 Minutes Innings Break.'
                : '2nd Innings Finished.'
            }`,
            summary: summaryMsg,
          }),
        );
        state.matchStatus = 'BREAK';
      }
    },
    startSecondInnings(state) {
      state.currentInnings = 2;
      state.matchStatus = 'INNINGS_2';
      state.commentary.unshift(
        mkEvent('MATCH_STATUS', {
          status: 'Innings 2 Start',
          summary: `${state.teamB.name} batting`,
        }),
      );
    },
    finishMatch(state) {
      state.matchStatus = 'FINISHED';
      const a = state.teamA;
      const b = state.teamB;
      let result = '';
      if (b.runs > a.runs)
        result = `${b.name} won by ${10 - b.wickets} wickets`;
      else if (b.runs === a.runs) result = 'Match tied';
      else result = `${a.name} won by ${a.runs - b.runs} runs`;
      state.summary = result;
      state.commentary.unshift(
        mkEvent('MATCH_STATUS', {
          status: 'Match Finished',
          summary: state.summary,
        }),
      );
    },
  },
});

export const { startMatch, processEvent, startSecondInnings, finishMatch } =
  matchSlice.actions;

export default matchSlice.reducer;
