import { desc, eq, ilike } from "drizzle-orm"
import { db } from "../../db"
import { blogs } from "../../db/schema"
import { getCurrentUser } from "./session"
import { addToReadingList } from "./readingLists"

export const getBlogs = async (filter?: string) => {
  return db.query.blogs.findMany({
    where: filter ? ilike(blogs.title, `%${filter}%`) : undefined,
    orderBy: desc(blogs.likes),
  })
}


export const addBlog = async (title: string, author: string, url: string) => {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error("User not authenticated")
  }
  const [newBlog] = await db.insert(blogs).values({
    title,
    author,
    url,
    userId: user.id,
  }).returning()
  await addToReadingList(newBlog.id)
}

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  })
}

export const addLikeBlog = async (id: number) => {
  const blog = await getBlogById(id)
  if (blog) {
    await db
      .update(blogs)
      .set({ likes: blog.likes + 1 })
      .where(eq(blogs.id, id))
  }
}