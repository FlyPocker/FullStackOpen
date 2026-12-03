const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

test('dummy returns one', () => {
  const blogs = []

  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})


describe('total likes', () => {
  const listWithOneBlog = [
    {
      _id: '5a422aa71b54a676234d17f8',
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
      likes: 5,
      __v: 0
    }
  ]
  test('of empty list is zero', () => {
    const blogs = [] 
    assert.strictEqual(listHelper.totalLikes(blogs), 0)
  })

  test('when list has only one blog, equals the likes of that', () => {
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })
})

describe('favorite blog', () => {
  const listWithOneBlog = [
    {
      title: 'Go To Statement Considered Harmful',
      author: 'Edsger W. Dijkstra',
      likes: 5
    }
  ]
  const listWithManyBlogs = [
    { title: 'First', author: 'Author One', likes: 5 },
    { title: 'Second', author: 'Author Two', likes: 10 },
    { title: 'Third', author: 'Author One', likes: 7 }
  ]

  test('of empty list is null', () => {
    assert.strictEqual(listHelper.favoriteBlog([]), null)
  })

  test('of a list with one blog returns that blog', () => {
    assert.deepStrictEqual(listHelper.favoriteBlog(listWithOneBlog), listWithOneBlog[0])
  })

  test('of a list with many blogs returns the blog with the most likes', () => {
    assert.deepStrictEqual(listHelper.favoriteBlog(listWithManyBlogs), listWithManyBlogs[1])
  })
})

describe('most blogs', () => {
  const listWithOneBlog = [{ author: 'Author One', likes: 5 }]
  const listWithManyBlogs = [
    { author: 'Author One', likes: 5 },
    { author: 'Author Two', likes: 10 },
    { author: 'Author One', likes: 7 }
  ]

  test('of empty list is null', () => {
    assert.strictEqual(listHelper.mostBlogs([]), null)
  })

  test('of a list with one blog returns its author and blog count', () => {
    assert.deepStrictEqual(listHelper.mostBlogs(listWithOneBlog), {
      author: 'Author One',
      blogs: 1
    })
  })

  test('of a list with many blogs returns the author with the most blogs', () => {
    assert.deepStrictEqual(listHelper.mostBlogs(listWithManyBlogs), {
      author: 'Author One',
      blogs: 2
    })
  })
})

describe('most likes', () => {
  const listWithOneBlog = [{ author: 'Author One', likes: 5 }]
  const listWithManyBlogs = [
    { author: 'Author One', likes: 5 },
    { author: 'Author Two', likes: 10 },
    { author: 'Author One', likes: 7 }
  ]

  test('of empty list is null', () => {
    assert.strictEqual(listHelper.mostLikes([]), null)
  })

  test('of a list with one blog returns its author and likes', () => {
    assert.deepStrictEqual(listHelper.mostLikes(listWithOneBlog), {
      author: 'Author One',
      likes: 5
    })
  })

  test('of a list with many blogs returns the author with the most likes', () => {
    assert.deepStrictEqual(listHelper.mostLikes(listWithManyBlogs), {
      author: 'Author One',
      likes: 12
    })
  })
})