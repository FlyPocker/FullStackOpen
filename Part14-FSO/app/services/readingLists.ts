import { and, eq } from "drizzle-orm"
import { db } from "../../db"
import { blogs, readingList } from "../../db/schema"
import { getCurrentUser } from "./session"

export const getReadingList = async () => {
    const user = await getCurrentUser()  
    if (!user) {
        return []
    }
    return db
    .select({
        id: blogs.id,
        read: readingList.read,
        title: blogs.title,
        author: blogs.author,
        url: blogs.url,
        likes: blogs.likes,
    })
    .from(readingList)
    .innerJoin(blogs, eq(readingList.blogId, blogs.id))
    .where(eq(readingList.userId, user.id))
}

export const addToReadingList = async (blogId: number) => {
  const user = await getCurrentUser()
    if (!user) {
        throw new Error("User not authenticated")
    }
    return db.insert(readingList).values({
        userId: user.id,
        blogId: blogId,
    })
}

export const removeFromReadingList = async (blogId: number) => {
  const user = await getCurrentUser()
    if (!user) {
        throw new Error("User not authenticated")
    }
    return db.delete(readingList).where(
        and(
            eq(readingList.userId, user.id),
            eq(readingList.blogId, blogId)
        )
    )
}

export const setReadingListStatus = async (blogId: number, read: boolean) => {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error("User not authenticated")
  }

  const [updatedItem] = await db
    .update(readingList)
    .set({ read })
    .where(
      and(
        eq(readingList.userId, user.id),
        eq(readingList.blogId, blogId)
      )
    )
    .returning({ id: readingList.id })

  if (!updatedItem) {
    throw new Error("Reading list item not found")
  }
}
