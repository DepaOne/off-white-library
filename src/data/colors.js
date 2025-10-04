// A tiny curated palette of subtle off‑whites.
// Teaching: Start with a flat array of plain objects. Introduce TypeScript or
// runtime validation (e.g. zod) only when complexity demands it.
// Each color includes: id (stable key), name (display), hex (raw value), and an optional
// note to illustrate future extensibility.

const colors = [
    { id: 'alabaster', name: 'Alabaster', hex: '#FAFAF7', note: 'Clean, faint warmth.' },
    { id: 'ivory', name: 'Ivory', hex: '#FFFFF0', note: 'Classic soft warmth.' },
    { id: 'bone', name: 'Bone', hex: '#E9E4D8', note: 'Dusty neutral, slight grey.' },
    { id: 'eggshell', name: 'Eggshell', hex: '#F2F0E4', note: 'Muted, lived‑in feel.' },
    { id: 'linen', name: 'Linen', hex: '#F3EFE9', note: 'Fabric-like subtle beige.' },
    { id: 'pearl', name: 'Pearl', hex: '#F8F7F3', note: 'Soft glow, almost pure.' },
    { id: 'cream', name: 'Cream', hex: '#FFF9E6', note: 'Warm, slightly rich tone.' },
    { id: 'parchment', name: 'Parchment', hex: '#F1E9D2', note: 'Historic, papery tan.' },
    { id: 'oyster', name: 'Oyster', hex: '#EDEBE6', note: 'Cooler, restrained neutral.' },
    { id: 'antique-white', name: 'Antique White', hex: '#FAEBD7', note: 'Gentle aged warmth.' },
]

export default colors
