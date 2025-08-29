# Portfolio Website Guidelines

## Typography and Font Sizes

### Base Font Size
- The base font size is controlled by `--font-size` in `/styles/globals.css`
- Currently set to 16px (you can change this to scale all text proportionally)
- Example: Change to `--font-size: 18px;` for larger overall text

### Font Size Scale
The following CSS variables control the typography scale:
- `--text-xs: 0.75rem;` (12px)
- `--text-sm: 0.875rem;` (14px) 
- `--text-base: 1rem;` (16px)
- `--text-lg: 1.125rem;` (18px)
- `--text-xl: 1.25rem;` (20px)
- `--text-2xl: 1.5rem;` (24px)
- `--text-3xl: 1.875rem;` (30px)
- `--text-4xl: 2.25rem;` (36px)
- `--text-5xl: 3rem;` (48px)
- `--text-6xl: 3.75rem;` (60px)

### How to Change Font Sizes
1. **Global scaling**: Change `--font-size` to scale everything proportionally
2. **Specific elements**: Modify individual `--text-*` variables
3. **Component level**: Use Tailwind classes like `text-lg`, `text-xl`, etc.

## Container Sizes

### Available Container Sizes
- `xs`: 320px
- `sm`: 384px
- `md`: 448px
- `lg`: 512px
- `xl`: 576px
- `2xl`: 672px
- `3xl`: 768px
- `4xl`: 896px
- `5xl`: 1024px
- `6xl`: 1152px (default)
- `7xl`: 1280px
- `full`: 1400px

### How to Use Containers
Use the `<Container>` component with a size prop:
```tsx
<Container size="4xl">Your content here</Container>
```

### How to Change Container Sizes
1. **Modify in CSS**: Update `--container-*` variables in `/styles/globals.css`
2. **Per component**: Use different `size` props on `<Container>` components

### Default Settings
- Default container size is `6xl` (1152px)
- All containers have automatic left/right margins and 1rem padding

## Example Customizations

### Make Everything Larger
```css
:root {
  --font-size: 18px; /* Increase base size */
  --container-full: 1600px; /* Wider max width */
}
```

### Tighter Typography Scale
```css
:root {
  --text-lg: 1.1rem;
  --text-xl: 1.2rem;
  --text-2xl: 1.4rem;
  /* etc... */
}
```

### Use Specific Containers Per Section
```tsx
<Container size="4xl">  {/* Narrower for text content */}
<Container size="full"> {/* Full width for galleries */}
```