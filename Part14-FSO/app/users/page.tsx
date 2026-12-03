import Link from "next/link"
import { getUsers } from "../services/users"
import Image from "next/image"
import profile from "./profile.jpg"

const Users = async () => {
  const users = await getUsers()

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="border rounded p-3 hover:bg-gray-50">
            <Link
              href={`/users/${user.id}`}
              className="text-lg font-semibold hover:underline"
            >
              {user.name}
            </Link>
            <Image
              src={profile}
              alt="User Avatar"
              width={50}
              height={50}
              className="rounded-full ml-2"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Users