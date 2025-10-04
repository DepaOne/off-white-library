// SwatchCard component
// Responsibilities:
// - Display a single color block
// - Show its human name + hex for reference
// Teaching: Accept only the data needed. Resist passing entire objects unless ergonomics justify it.

export default function SwatchCard({ name, hex, note }) {
    // Choose text color for contrast. For off‑whites most text will be dark; still demonstrate pattern.
    const textClass = 'text-neutral-800';

    return (
        <div
            className="group rounded-md border border-neutral-200 bg-white shadow-sm overflow-hidden flex flex-col"
        >
            {/* Color block */}
            <div
                className="h-24 w-full transition-colors"
                style={{ backgroundColor: hex }}
                aria-label={`${name} color swatch`}
            />
            {/* Meta info */}
            <div className="p-3 flex-1 flex flex-col">
                <div className={`font-medium text-sm ${textClass}`}>{name}</div>
                <code className="text-xs text-neutral-500 tracking-wide">{hex}</code>
                {/* Future extension: show note on hover or toggle — left inline for learning. */}
                {note && (
                    <p className="text-[10px] mt-1 text-neutral-400 leading-snug line-clamp-2">
                        {note}
                    </p>
                )}
            </div>
        </div>
    )
}
