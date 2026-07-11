export const PLAYER_COLORS = ['red', 'green', 'yellow', 'blue'];

export const MAX_PLAYERS = 4;
export const MIN_PLAYERS = 2;
export const TOKENS_PER_PLAYER = 4;
export const BOARD_SIZE = 52;

export const ROOM_STATUS = {
  WAITING: 'waiting',
  PLAYING: 'playing',
  FINISHED: 'finished',
};

export const GAME_EVENTS = {
  ROOM_JOIN: 'room:join',
  ROOM_UPDATED: 'room:updated',
  ROOM_READY: 'room:ready',
  GAME_START: 'game:start',
  GAME_STARTED: 'game:started',
  GAME_ROLL_DICE: 'game:roll-dice',
  GAME_DICE_ROLLED: 'game:dice-rolled',
  GAME_MOVE_TOKEN: 'game:move-token',
  GAME_TOKEN_MOVED: 'game:token-moved',
  PLAYER_DISCONNECTED: 'player:disconnected',
  CHAT_JOIN: 'chat:join',
  CHAT_MESSAGE: 'chat:message',
  ERROR: 'error',
};

export const API_ROUTES = {
  AUTH_SIGNUP: '/api/auth/signup',
  AUTH_LOGIN: '/api/auth/login',
  AUTH_PROFILE: '/api/auth/profile',
  ROOMS: '/api/rooms',
  LEADERBOARD: '/api/leaderboard',
};
