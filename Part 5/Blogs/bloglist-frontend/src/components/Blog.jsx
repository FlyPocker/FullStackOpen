import Togglable from './Togglable'
import { useParams } from 'react-router-dom'

const Blog = ({ blog: blogProp, blogs = [], handleLike, handleRemove, user }) => {
  const id = useParams().id
  const blog = blogProp || blogs.find((blog) => blog.id === id)

  if (!blog) {
    return null
  }

  const blogStyle = {
    paddingTop: 2,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5,
  }

  const addLike = () => {
    const updatedBlog = {
      ...blog,
      likes: blog.likes + 1,
      user: blog.user?.id || blog.user,
    }
    handleLike?.(blog.id, updatedBlog)
  }

  const blogRemove = () => {
    handleRemove?.(blog.id)
  }

  const RemoveButtonVisibility = () => {
    return user !== null && user?.username === blog.user?.username ? (
      <div>
        <button onClick={blogRemove}>Remove</button>
      </div>
    ) : (
      <></>
    )
  }

  return (
    <div className="blog" style={blogStyle}>
      <h2>
        {blog.title} {blog.author}
      </h2>
      <Togglable buttonLabelShow="show" buttonLabelHide="hide">
        <div>
          <div>{blog.url}</div>
          <div>
            Likes: {blog.likes}
            <button onClick={addLike}>Like</button>
          </div>
          <div>{blog.id}</div>
          <div>{blog.user?.name}</div>
          <RemoveButtonVisibility />
        </div>
      </Togglable>
    </div>
  )
}

export default Blog
