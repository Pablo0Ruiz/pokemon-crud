const { server } = require('./app');
const { closeDb, connectDb } = require('./config/connecDb');

connectDb();

afterAll(async () => {
  await closeDb().catch(() => {});
  if (server && server.close) {
    await new Promise((resolve) => server.close(resolve));
  }
});
