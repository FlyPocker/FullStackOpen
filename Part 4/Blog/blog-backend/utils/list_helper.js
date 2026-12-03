const dummy = (blogs) => {
  return 1
}   
const totalLikes = (blogs) => {
  const reducer = (sum, item) => {
    return sum + item.likes
  }
  return blogs.reduce(reducer, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  return blogs.reduce((favorite, blog) =>
    blog.likes > favorite.likes ? blog : favorite
  )
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const authorCounts = blogs.reduce((counts, { author }) => {
    counts[author] = (counts[author] || 0) + 1
    return counts
  }, {})

  const author = Object.keys(authorCounts).reduce((bestAuthor, currentAuthor) =>
    authorCounts[currentAuthor] > authorCounts[bestAuthor] ? currentAuthor : bestAuthor
  )

  return { author, blogs: authorCounts[author] }
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const likesByAuthor = blogs.reduce((likes, { author, likes: blogLikes }) => {
    likes[author] = (likes[author] || 0) + blogLikes
    return likes
  }, {})

  const author = Object.keys(likesByAuthor).reduce((bestAuthor, currentAuthor) =>
    likesByAuthor[currentAuthor] > likesByAuthor[bestAuthor] ? currentAuthor : bestAuthor
  )

  return { author, likes: likesByAuthor[author] }
}

module.exports = {
  totalLikes,
  dummy,
  favoriteBlog,
  mostBlogs,
  mostLikes
}