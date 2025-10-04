// SwatchGrid component
// Responsibility: layout collection of swatches.
// Teaching: Derive UI from data; avoid manual repetition.
// Keep layout decisions here; card stays ignorant of grid context.

import SwatchCard from './SwatchCard.jsx'

export default function SwatchGrid({ colors }) {
    return (
        <section>
            <h2 className="sr-only">Color swatches</h2>
            <div
                className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            >
                {colors.map(c => (
                    <SwatchCard key={c.id} name={c.name} hex={c.hex} note={c.note} />
                ))}
            </div>
        </section>
    )
}
