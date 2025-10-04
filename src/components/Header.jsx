// Header component
// Teaching: Keep presentational components pure and stateless when possible.
// This keeps reasoning simple and encourages reuse.

export default function Header() {
    return (
        <header className="mb-10 text-center">
            <h1 className="text-3xl font-semibold tracking-tight mb-2">Off‑Whites Library</h1>
            <p className="text-sm text-neutral-600 max-w-prose mx-auto">
                A tiny palette of nuanced near‑whites. This project is intentionally small so you
                can practice structuring React + Tailwind for easy growth later.
            </p>
        </header>
    )
}
