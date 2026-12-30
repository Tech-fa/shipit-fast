import Fastify, { type FastifyInstance } from "fastify";

/** An empty server: it starts and answers 404 to everything. Later tickets add the routes. */
export function buildServer(): FastifyInstance {
  return Fastify();
}
