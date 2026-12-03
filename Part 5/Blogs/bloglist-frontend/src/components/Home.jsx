import { Link } from "react-router-dom";
import Blog from "./Blog";

const Home = ({ blogs }) => {
    return (
        <div>
            <h2>Blogs</h2>
            {[...blogs]
            .sort((a,b) => b.likes - a.likes)
            .map(blog =>
                //<Blog key={blog.id} blog={blog} handleLike={handleLike} handleRemove={handleRemoveBlog} user={user}/>
                <Link to={`/blogs/${blog.id}`} key={blog.id}>
                    <div className="blog-link">
                        {blog.title} {blog.author}  
                    </div>
                </Link>
            )}
        </div>
    )
}
export default Home