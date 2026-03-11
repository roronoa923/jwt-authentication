const {pgTable, varchar,uuid,text } = require("drizzle-orm/pg-core");

const usersTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar({ length: 90 }).notNull(),
  lastName: varchar({length: 90}),
  email: varchar({ length: 150 }).notNull().unique(),
  password: text().notNull(),
  salt: text().notNull()
});
module.exports=usersTable

