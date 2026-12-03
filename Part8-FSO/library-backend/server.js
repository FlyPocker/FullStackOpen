const http = require("http");
const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");
const { WebSocketServer } = require("ws");
const { useServer } = require("graphql-ws/use/ws");
const { makeExecutableSchema } = require("@graphql-tools/schema");
const jwt = require("jsonwebtoken");

const resolvers = require("./resolvers");
const typeDefs = require("./schema");
const User = require("./models/user");

const getUserFromToken = async (auth) => {
  if (!auth || !auth.startsWith("Bearer ")) {
    return null;
  }
  try {
    const decodedToken = jwt.verify(auth.substring(7), process.env.JWT_SECRET);
    return await User.findById(decodedToken.id);
  } catch (error) {
    return null;
  }
};

const startServer = async (port) => {
  const app = express();
  const httpServer = http.createServer(app);
  const schema = makeExecutableSchema({ typeDefs, resolvers });
  const apolloServer = new ApolloServer({
    schema,
  });
  await apolloServer.start();

  app.use(cors(), express.json(), expressMiddleware(apolloServer, {
    context: async ({ req }) => {
      const currentUser = await getUserFromToken(req.headers.authorization);
      return { currentUser };
    },
  }));

  const wsServer = new WebSocketServer({
    server: httpServer,
    path: "/graphql",
  });
  useServer({
    schema,
    context: async (ctx) => {
      const currentUser = await getUserFromToken(
        ctx.connectionParams?.authorization,
      );
      return { currentUser };
    },
  }, wsServer);

  await new Promise((resolve) => httpServer.listen({ port }, resolve));
  console.log(`Server ready at http://localhost:${port}`);
  return { apolloServer, httpServer, wsServer };
};

module.exports = startServer;
