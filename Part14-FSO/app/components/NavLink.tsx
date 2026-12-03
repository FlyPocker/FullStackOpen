import Link from "next/link"

interface NavLinkProps {
  href: string
  children: React.ReactNode
}

const NavLink = ({ href, children }: NavLinkProps) => {
  return (
    <Link href={href} className="hover:text-gray-300 hover:decoration-3 hover:underline underline-offset-3 font-semibold">
      {children}
    </Link>
  )
}

export default NavLink