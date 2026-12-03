import { notFound } from "next/navigation"
import { Suspense } from "react"
import { getBlogById } from "../../services/blogs"
import { likeBlog } from "../../actions/blogs"
import { addBlogToReadingList } from "../../actions/readingLists"
import { getReadingList } from "@/app/services/readingLists"

const BlogDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))
  const readingList = await getReadingList()
  const isInReadingList = readingList.some((item) => item.id === Number(id))
  console.log("isInReadingList:", isInReadingList)

  if (!blog) {
    notFound()
  }

  return (
    <div className="max-w-2xl mt-2 mx-auto p-5 border rounded shadow-md bg-gray-50" data-testid="blog-detail">
      <h2 className="font-bold text-xl" data-testid="blog-title">{blog.title}</h2>
      <p className="text-gray-600" data-testid="blog-author">{blog.author}</p>
      <p>{blog.url}</p>
      <form action={likeBlog}>
        <input type="hidden" name="id" value={blog.id} />
        <p className="text-gray-600">Likes: {blog.likes}</p>
        <button type="submit" className="bg-blue-500 hover:bg-blue-400 font-bold text-white px-3 py-2 rounded text-sm">
          Like
        </button>  
      </form>
      <form action={addBlogToReadingList} className="mt-3">
        <input type="hidden" name="id" value={blog.id} />
        <input type="hidden" name="isInReadingList" value={String(isInReadingList)} />
        {!isInReadingList ?
          <button type="submit" data-testid="add-to-reading-list-button" className="bg-green-700 hover:bg-green-600 font-bold text-white px-3 py-2 rounded text-sm">
          Add to Reading List
          </button>
          :
          <button type="submit" className="bg-gray-500 hover:bg-gray-400 font-bold text-white px-3 py-2 rounded text-sm">
          Remove from Reading List
          </button>
        }
        
      </form>
    </div>
  )
}

const BlogPage = ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <Suspense fallback={<p>Loading blog...</p>}>
      <BlogDetails params={params} />
    </Suspense>
  )
}

export default BlogPage