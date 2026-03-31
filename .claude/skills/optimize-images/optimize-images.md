# Optimize Images — Convert & Compress Photos for Web

Converts all images in `public/photos/` to WebP format and reports size savings.

## Steps

1. Check if `sharp` is installed:
```
ls node_modules/sharp 2>/dev/null || echo "not installed"
```

2. If not installed, add it as a dev dependency:
```
npm install --save-dev sharp
```

3. Run the conversion script:
```
node .claude/skills/optimize-images/optimize.mjs
```

4. Find any source files still referencing the old filenames:
```
grep -r "\\.jpg\|\.jpeg\|\.png" src/ --include="*.jsx" --include="*.tsx" --include="*.js" --include="*.ts" --include="*.css" -l
```

5. Update any `src` or `import` references in those files to use the `.webp` versions.

6. Report: files converted, total size savings, and source files updated.

## Notes

- Keep the original `.jpg`/`.png` files as fallback.
- `quality: 82` balances size and visual quality. Adjust in `optimize.mjs` if needed.
