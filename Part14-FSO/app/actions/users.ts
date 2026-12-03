"use server"

import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { db } from "../../db"
import { users } from "../../db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { getCurrentUser } from "../services/session"
import { generateUserApiToken } from "../services/users"


export type FormErrors = {
  username?: string,
  password?: string,
  passwordConfirm?: string,
}
export type FormState = {
  values: {
    username: string,
    name: string,
  },
  errors?: FormErrors
}

export const registerUser = async (prevState: FormState ,formData: FormData) => {
  const username = (formData.get("username") as string)?.trim()
  const name = (formData.get("name") as string)?.trim()
  const password = formData.get("password") as string
  const confirmPassword = formData.get("confirmPassword") as string
  const errors: FormErrors = {}

  if (username.length < 4) {
    errors.username = "Username must be at least 4 characters long"
  }
  if (password.length < 4) {
    errors.password = "Password must be at least 4 characters long"
  }
  if (password !== confirmPassword) {
    errors.passwordConfirm = "Passwords do not match"
  }
  const [existingUser] = await db.select().from(users).where(eq(users.username, username)).limit(1)
  if (existingUser) {
    errors.username = "Username already exists"
  }
  if (Object.keys(errors).length > 0) {
    const values = { username, name }
    return { values, errors }
  }
  const passwordHash = await bcrypt.hash(password, 10)

  await db.insert(users).values({ username, name, passwordHash })

  redirect("/login")
}


export const generateApiToken = async () => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }
  await generateUserApiToken(user.id)
  revalidatePath("/me")
}