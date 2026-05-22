# Regenerating PNG Assets

The SVG icon has been updated to the "Orbital A" design. To ensure consistency across the extension, the PNG assets should be regenerated from the new SVG.

## Files to Update:
1. `resources/icons/icon.png`
2. `resources/only_logo.png`
3. `resources/icons/logo_with_title_bordered.png`

## Suggested Commands:
If you have ImageMagick installed, you can use the following commands:

```bash
# Generate icon.png (standard 128x128 or 256x256)
magick -background none resources/icons/sidebar-icon.svg -resize 128x128 resources/icons/icon.png

# Generate only_logo.png
magick -background none resources/icons/sidebar-icon.svg -resize 512x512 resources/only_logo.png
```

*Note: For `logo_with_title_bordered.png`, it is recommended to use a design tool (like Figma or Inkscape) to combine the new icon with the "AG Multi" text and appropriate borders.*
