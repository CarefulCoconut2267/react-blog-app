export default function Footer() {
    return (
        <footer className="mt-auto border-t border-gray-200 bg-gray-800 px-6 py-6 text-center text-sm text-white">
            <p>&copy; {new Date().getFullYear()} Bloggit. All rights reserved.</p>
        </footer>
    )
}