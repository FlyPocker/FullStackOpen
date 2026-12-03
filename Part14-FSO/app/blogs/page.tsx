import { getBlogs } from '../services/blogs'
import { searchBlog } from '../actions/blogs'
import { BlogBox } from '../components/BlogBox'

const Blogs = async ({
    searchParams,
}: {
    searchParams: Promise<{ title?: string }>
}) => {
    const { title } = await searchParams
    const blogs = await getBlogs(title)

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-4">Blogs</h2>
            <form action={searchBlog} className="mb-4 flex">
                <input type="text" name="title" placeholder="Search by title..." className="border border-gray-300 rounded-md p-2 mr-2" data-testid="filter-input"></input>
                <button type="submit" data-testid="search-button" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Search
                </button>
            </form>
            <ul className="space-y-2" data-testid="blogs-list">
                {blogs.map((blog) => (
                    <BlogBox key={blog.id} blog={blog} />
                ))}
            </ul>
        </div>
    )
}

export default Blogs