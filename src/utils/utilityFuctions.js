import uuid from 'react-native-uuid';

export const mkEvent = (type, payload) => ({
  id: uuid.v4(),
  type,
  payload,
  timeStamp: Date.now(),
});
