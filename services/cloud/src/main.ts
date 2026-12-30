import { buildServer } from "./server.js";

const address = await buildServer().listen({ host: "127.0.0.1", port: 3000 });
console.log(`Ship It Fast Cloud listens on ${address}`);
