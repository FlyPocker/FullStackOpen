import { eq } from "drizzle-orm"
import { db } from "../../db"

import { users } from "../../db/schema"

export const getUsers = async () => {
  return db.query.users.findMany()
}

export const getUserById = async (id: number) => {
  return db.query.users.findFirst({
    where: eq(users.id, id),
  })
}

export const getUserWithBlogs = async (id: number) => {
  return db.query.users.findFirst({
    where: eq(users.id, id),
    with: { blogs: true },
  })
}

export const generateUserApiToken = async (userId: number) => {
  const token = crypto.randomUUID()
  await db.update(users)
    .set({ apiToken: token })
    .where(eq(users.id, userId))
  return token
}