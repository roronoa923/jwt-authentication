require('dotenv/config');
const { defineConfig } =  require('drizzle-kit');

export default defineConfig({
  schema: './model/index.js',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
