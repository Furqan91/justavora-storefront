/** "Colour: Sage · Size: Medium", or an empty string. */
export const optionText = (item: { color?: string | null; size?: string | null }) =>
  [item.color ? `Colour: ${item.color}` : '', item.size ? `Size: ${item.size}` : ''].filter(Boolean).join(' · ')
