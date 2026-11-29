import { Server } from "../utils/types";

// Temporary development endpoint. SA-MP's conventional query port is 7777.
export const CUSTOM_SERVER = {
  ip: "127.0.0.1",
  port: 7777,
  name: "My Server",
};

export const createCustomServer = (): Server => ({
  ip: CUSTOM_SERVER.ip,
  port: CUSTOM_SERVER.port,
  hostname: CUSTOM_SERVER.name,
  playerCount: 0,
  maxPlayers: 0,
  gameMode: "",
  language: "",
  hasPassword: false,
  version: "",
  usingOmp: false,
  partner: false,
  ping: 9999,
  players: [],
  password: "",
  rules: {
    artwork: "",
    mapname: "",
    lagcomp: "",
    version: "",
    weather: "",
    weburl: "",
    worldtime: "",
  },
});
