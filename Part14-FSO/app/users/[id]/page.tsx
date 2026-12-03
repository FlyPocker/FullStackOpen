import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserWithBlogs } from "../../services/users"

const UserPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const user = await getUserWithBlogs(Number(id))

  if (!user) {
    notFound()
  }

  return (
    <div className="max-w-2xl mt-2 mx-auto p-5 border rounded shadow-md bg-gray-50">
      <h2 className="font-bold text-xl">{user.name}</h2>
      <p className="text-gray-600">Username: {user.username}</p>
      <h3 className="font-semibold text-lg mt-4 mb-2">Blogs</h3>
      <ul className="space-y-2">
        {user.blogs.map((blog) => (
          <li key={blog.id} className="border rounded p-3 hover:bg-gray-50">
            <Link
              href={`/blogs/${blog.id}`}
              className="font-semibold hover:underline"
            >
              {blog.title}
            </Link>
            <p className="text-gray-600">Likes: {blog.likes}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserPage