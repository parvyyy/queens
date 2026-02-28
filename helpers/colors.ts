type RGB = [number, number, number];

// Extracts the RGB values from a CSS `style`.
export const getRGBFromStyle = (style: string) : RGB => {
    const match = style.match(/rgb\((\d+), (\d+), (\d+)\)/);

    if (!match) return [0, 0, 0];

    return [
        parseInt(match[1]),
        parseInt(match[2]),
        parseInt(match[3])
    ]
}

// Converts an RGB array into a hexcode.
export const getHexFromRGB = (rgb: RGB) => {
    return rgb[0].toString(16).padStart(2, "0") 
            + rgb[1].toString(16).padStart(2, "0") 
            + rgb[2].toString(16).padStart(2, "0")
    }