import { test, expect } from '@playwright/test'

const firstUser = {
  name: 'Majkel Dzekson',
  username: 'Jeksi',
  password: '2137',
}

const secondUser = {
  name: 'Karol Wojtyla',
  username: 'Papi',
  password: '420',
}

const createBlog = async (page, title = 'Blog about cute kittens') => {
  await page.getByRole('link', { name: 'new blog' }).click()
  await expect(page.getByRole('heading', { name: 'Create new blog' })).toBeVisible()
  await page.getByRole('textbox', { name: 'title:' }).fill(title)
  await page.getByRole('textbox', { name: 'author:' }).fill('Test Author')
  await page.getByRole('textbox', { name: 'url:' }).fill('https://example.com')
  await page.getByRole('button', { name: 'create' }).click()
  await page.getByRole('link', { name: 'blogs' }).click()
  await expect(page.getByText(`${title} Test Author`)).toBeVisible()
}

const openBlog = async (page, title) => {
  await page.getByRole('link', { name: new RegExp(title) }).click()
  await expect(page.getByRole('button', { name: 'show' })).toBeVisible()
  await page.getByRole('button', { name: 'show' }).click()
}

test.describe('Blog app', () => {
  test.beforeEach(async ({ page }) => {
    await page.request.post('/api/testing/reset')
    await page.request.post('/api/users', { data: firstUser })
    await page.request.post('/api/users', { data: secondUser })
    await page.goto('/')
  })

  test('login form is shown', async ({ page }) => {
    await page.getByRole('link', { name: 'login' }).click()
    await expect(page.getByText('Log in to blog app')).toBeVisible()
  })

  test('login fails with wrong credentials', async ({ page }) => {
    await page.getByRole('link', { name: 'login' }).click()
    await page.getByRole('textbox', { name: 'username' }).fill(firstUser.username)
    await page.getByRole('textbox', { name: 'password' }).fill('wrong-password')
    await page.getByRole('button', { name: 'login' }).click()

    await expect(page.locator('.error')).toContainText(
      'nieprawidłowa nazwa użytkownika lub hasło'
    )
    await expect(page.getByRole('link', { name: 'login' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'logout' })).not.toBeVisible()
  })

  test.describe('when logged in', () => {
    test.beforeEach(async ({ page }) => {
      await page.getByRole('link', { name: 'login' }).click()
      await page.getByRole('textbox', { name: 'username' }).fill(firstUser.username)
      await page.getByRole('textbox', { name: 'password' }).fill(firstUser.password)
      await page.getByRole('button', { name: 'login' }).click()
      await expect(page.getByText(`Zalogowano jako ${firstUser.name}`)).toBeVisible()
    })

    test('user can create a blog', async ({ page }) => {
      await createBlog(page)
    })

    test('creator can delete a blog', async ({ page }) => {
      await createBlog(page)
      await openBlog(page, 'Blog about cute kittens')
      await page.getByRole('button', { name: 'Remove' }).click()
      await expect(page.getByRole('link', { name: /Blog about cute kittens/ })).not.toBeVisible()
    })

    test('logged in user can like a blog', async ({ page }) => {
      await createBlog(page)
      await openBlog(page, 'Blog about cute kittens')
      await page.getByRole('button', { name: 'Like' }).click()
      await expect(page.getByText('Likes: 1')).toBeVisible()
    })

    test('blogs are ordered by likes', async ({ page }) => {
      await createBlog(page, 'First blog')
      await openBlog(page, 'First blog')
      await page.getByRole('button', { name: 'Like' }).click()
      await expect(page.getByText('Likes: 1')).toBeVisible()

      await createBlog(page, 'Second blog')
      await openBlog(page, 'Second blog')
      await page.getByRole('button', { name: 'Like' }).click()
      await expect(page.getByText('Likes: 1')).toBeVisible()
      await page.getByRole('button', { name: 'Like' }).click()
      await expect(page.getByText('Likes: 2')).toBeVisible()

      await page.getByRole('link', { name: 'blogs' }).click()
      await expect(page.locator('.blog-link')).toHaveText([
        'Second blog Test Author',
        'First blog Test Author'
      ])
    })

    test('another user cannot delete the blog', async ({ page }) => {
      await createBlog(page)
      await page.getByRole('button', { name: 'logout' }).click()
      await page.getByRole('link', { name: 'login' }).click()
      await page.getByRole('textbox', { name: 'username' }).fill(secondUser.username)
      await page.getByRole('textbox', { name: 'password' }).fill(secondUser.password)
      await page.getByRole('button', { name: 'login' }).click()
      await openBlog(page, 'Blog about cute kittens')
      await expect(page.getByRole('button', { name: 'Remove' })).not.toBeVisible()
    })
  })
})
