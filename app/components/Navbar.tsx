import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="flex gap-4 bg-gray-800 p-4 text-white">
            <Link href="/">Dashboard</Link>
            <Link href="/home">Home</Link>
            <Link href="/aboutus">About Us</Link>
            <Link href="/products">Product</Link>
        </nav>
    )
}