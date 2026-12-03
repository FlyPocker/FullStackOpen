import {getCurrentUser} from "@/app/services/session"
import { generateApiToken } from "../actions/users"
import { getReadingList } from "../services/readingLists"
import { updateReadingListStatus } from "../actions/readingLists"
import Link from "next/link"
import { redirect } from "next/navigation"

const mePage = async () => {
  const user = await getCurrentUser()
  const readingList = await getReadingList()

  if (!user) {
    redirect("/login")
  }

  const unreadBlogs = readingList.filter((blog) => !blog.read)
  const readBlogs = readingList.filter((blog) => blog.read)

  return (
    <div className="flex gap-4 p-4">
      <div className="max-w-2xl mt-2 mx-auto p-5 border rounded shadow-md bg-gray-50">
        <div data-testid="user-profile">
          <h2 className="font-bold text-xl my-2">My Profile</h2>
          <p className="text-gray-600" data-testid="user-username">Username: {user.username}</p>
          <p className="text-gray-600" data-testid="user-name">Name: {user.name}</p>
          <p className="text-gray-600">ID: {user.id}</p>
        </div>
        <div data-testid="api-token-section">
          <h2 className="font-bold text-xl my-4">API Token</h2>
          <div className="bg-gray-200 p-3 rounded-xl">
            <p className="font-semibold">Current token:</p>
            {user.apiToken ? (
              <div data-testid="token-display"><code data-testid="api-token">{user.apiToken}</code></div>
            ) : (
              <p data-testid="no-token-message">No token generated yet</p>
            )}
          </div>
          <form action={generateApiToken}>
            <button
              data-testid="generate-token-button"
              className="bg-blue-500 hover:bg-blue-400 font-bold text-white px-3 py-2 rounded text-sm mt-4"
              type="submit">
                Generate new token
            </button>
          </form>
        </div>
      </div>
      <div data-testid="reading-list-section" className="contents">
        {readingList.length === 0 && <p data-testid="empty-reading-list">No blogs in reading list</p>}
        <div className="max-w-2xl mt-2 mx-auto p-5 border rounded shadow-md bg-gray-50" data-testid="unread-section">
          <h2 className="font-bold text-xl my-2">Unread ({unreadBlogs.length})</h2>
          {unreadBlogs.length === 0 && <p data-testid="no-unread-blogs">No unread blogs</p>}
          <ul className="space-y-2">
            {unreadBlogs.map((blog) => (
              <li key={blog.id} className="border rounded p-3 bg-yellow-100 hover:bg-yellow-50 flex items-center justify-between gap-3">
                <Link href={`/blogs/${blog.id}`} className="font-semibold hover:underline">
                  {blog.title}
                </Link>
                <form action={updateReadingListStatus}>
                  <input type="hidden" name="blogId" value={blog.id} />
                  <input type="hidden" name="read" value="true" />
                  <button
                    data-testid={`mark-read-${blog.id}`}
                    className="bg-blue-500 hover:bg-blue-400 font-bold text-white px-3 py-2 rounded text-sm"
                    type="submit"
                  >
                    Mark as read
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </div>
        <div className="max-w-2xl mt-2 mx-auto p-5 border rounded shadow-md bg-gray-50">
          <h2 className="font-bold text-xl my-2">Read ({readBlogs.length})</h2>
          <ul className="space-y-2">
            {readBlogs.map((blog) => (
              <li key={blog.id} className="border rounded p-3 bg-green-100 hover:bg-green-50 flex items-center justify-between gap-3">
                <Link href={`/blogs/${blog.id}`} className="font-semibold hover:underline">
                  {blog.title}
                </Link>
                <form action={updateReadingListStatus}>
                  <input type="hidden" name="blogId" value={blog.id} />
                  <input type="hidden" name="read" value="false" />
                  <button
                    className="bg-blue-500 hover:bg-blue-400 font-bold text-white px-3 py-2 rounded text-sm"
                    type="submit"
                  >
                    Mark as unread
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default mePage