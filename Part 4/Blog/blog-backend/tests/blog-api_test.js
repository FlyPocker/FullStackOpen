const { test, describe, beforeEach, after } = require('node:test')
const assert = require('node:assert')
const supertest = require('supertest')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const app = require('../app')
const Blog = require('../models/blog')
const User = require('../models/user')

const api = supertest(app)

describe('Blog API with authentication', () => {
  let token = null
  let savedUserId = null

  beforeEach(async () => {
    await Blog.deleteMany({})
    await User.deleteMany({})

    const passwordHash = await bcrypt.hash('sekretnehaslo', 10)
    const user = new User({
      username: 'root',
      name: 'Superuser',
      passwordHash
    })
    const savedUser = await user.save()
    savedUserId = savedUser.id

    const loginResponse = await api
      .post('/api/login')
      .send({ username: 'root', password: 'sekretnehaslo' })

    token = loginResponse.body.token

    const initialBlog = new Blog({
      title: 'Początkowy blog w bazie',
      author: 'Michał',
      url: 'https://fullstackopen.com',
      likes: 5,
      user: savedUserId
    })
    await initialBlog.save()
  })

  describe('GET /api/blogs', () => {
    test('returns JSON and the correct number of blogs', async () => {
      const response = await api
        .get('/api/blogs')
        .expect(200)
        .expect('Content-Type', /application\/json/)

      assert.strictEqual(response.body.length, 1)
    })

    test('returns blogs with id instead of _id', async () => {
      const response = await api.get('/api/blogs').expect(200)

      assert.ok(response.body[0].id)
      assert.strictEqual(response.body[0]._id, undefined)
    })
  })

  describe('POST /api/blogs', () => {
    test('succeeds with valid data and token', async () => {
      const newBlog = {
        title: 'Nowy testowy blog',
        author: 'Michał',
        url: 'http://test.pl',
        likes: 1
      }

      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      const blogsAtEnd = await Blog.find({})
      assert.strictEqual(blogsAtEnd.length, 2)

      const titles = blogsAtEnd.map(b => b.title)
      assert(titles.includes('Nowy testowy blog'))
    })

    test('defaults likes to zero when omitted', async () => {
      const newBlog = {
        title: 'Blog bez lajków',
        author: 'Michał',
        url: 'http://test.pl'
      }

      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send(newBlog)
        .expect(201)

      const savedBlog = await Blog.findOne({ title: newBlog.title })
      assert.strictEqual(savedBlog.likes, 0)
    })

    test('fails with status 400 when title or url is missing', async () => {
      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send({ author: 'Michał', url: 'http://test.pl' })
        .expect(400)

      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'Blog bez URL-a', author: 'Michał' })
        .expect(400)
    })

    test('fails with status 401 if token is missing', async () => {
      const newBlog = {
        title: 'Blog bez autoryzacji',
        author: 'Haker',
        url: 'http://zly-link.pl',
        likes: 0
      }

      await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(401)

      const blogsAtEnd = await Blog.find({})
      assert.strictEqual(blogsAtEnd.length, 1)
    })
  })

  describe('PUT /api/blogs/:id', () => {
    test('updates the number of likes', async () => {
      const blogToUpdate = await Blog.findOne({ author: 'Michał' })
      const updatedBlog = {
        title: blogToUpdate.title,
        author: blogToUpdate.author,
        url: blogToUpdate.url,
        likes: 12
      }

      const response = await api
        .put(`/api/blogs/${blogToUpdate.id}`)
        .send(updatedBlog)
        .expect(200)
        .expect('Content-Type', /application\/json/)

      assert.strictEqual(response.body.likes, 12)
      const savedBlog = await Blog.findById(blogToUpdate.id)
      assert.strictEqual(savedBlog.likes, 12)
    })
  })

  describe('DELETE /api/blogs/:id', () => {
    test('succeeds with status 204 if token is valid and user is creator', async () => {
      const blogsAtStart = await Blog.find({})
      const blogToDelete = blogsAtStart[0]

      await api
        .delete(`/api/blogs/${blogToDelete.id}`)
        .set('Authorization', `Bearer ${token}`)
        .expect(204)

      const blogsAtEnd = await Blog.find({})
      assert.strictEqual(blogsAtEnd.length, 0)
    })
  })
})

after(async () => {
  await mongoose.connection.close()
})