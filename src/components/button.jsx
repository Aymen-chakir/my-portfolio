function Button({ children }) {
    return(
        <button className="px-6 py-3 rounded-full border border-gray-300 text-black hover:bg-gray-100 transition">
            {children}
        </button>
    )
}

export default Button