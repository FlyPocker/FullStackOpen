import Link from "next/link"
import type { blogs } from "../../db/schema"

type Blog = Pick<
  typeof blogs.$inferSelect,
  "id" | "title" | "author" | "url" | "likes"
>

export const BlogBox = ({ blog }: { blog: Blog }) => (
  <li className="border rounded p-3 hover:bg-gray-50">
    <Link
      href={`/blogs/${blog.id}`}
      className="text-lg font-semibold hover:underline"
    >
      <h2>{blog.title}</h2>
    </Link>
    <p>By {blog.author}</p>
    <p>{blog.likes} likes</p>
    <Link
      href={blog.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      Read more
    </Link>
  </li>
)
