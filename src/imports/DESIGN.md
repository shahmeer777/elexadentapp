# Design System Strategy

## 1. Overview & Creative North Star: "The Clinical Curator"

This design system moves beyond the standard, utilitarian blue-and-white healthcare template to establish an editorial, high-trust digital environment. Our Creative North Star is **"The Clinical Curator."** It represents a marriage between surgical precision and human-centric warmth. 

To achieve this, we reject the "boxed-in" layout of traditional web design. Instead, we use **intentional asymmetry**, high-tonal depth, and expansive negative space to guide the eye. We prioritize a "layered editorial" look where information isn't just displayed; it is presented on a stage of sophisticated surfaces. By utilizing intentional overlaps and a rigorous typography scale, we transform clinical data into an authoritative brand narrative.

---

## 2. Colors: Tonal Architecture

This system relies on a sophisticated blue spectrum to project stability. We avoid "flatness" by utilizing Material Design-inspired tokens that create a natural sense of light and environment.

### The Palette
- **Primary (`#0053a6`) & Primary Container (`#046bd2`):** Our core of authority. Use the `primary_container` for high-impact brand moments and `primary` for interactive depth.
- **Surface Hierarchy:** 
    - `surface_container_lowest` (#ffffff): Used for floating "hero" cards.
    - `surface` (#f8f9ff): The base canvas.
    - `surface_container_low` (#eff4ff): Used to define secondary logical zones.
- **Accent & Status:** Use `tertiary` (#48566b) for muted meta-information and `error` (#ba1a1a) for critical alerts.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to separate sections. We define boundaries exclusively through background shifts. A `surface_container_low` section should sit directly against a `surface` background to create a clean, modern break without the visual clutter of a line.

### Glass & Gradient
To inject "soul" into the UI, main CTAs and hero backgrounds should utilize a subtle linear gradient transitioning from `primary` to `primary_container`. For floating navigational elements, use **Glassmorphism**: apply a semi-transparent `surface` color with a `20px` backdrop-blur to allow the background content to bleed through softly.

---

## 3. Typography: Editorial Authority

We use a tri-font system to balance modern tech aesthetics with classic readability.

- **Display & Headline (Manrope):** High-impact, wide, and modern. Use `display-lg` (3.5rem) with tight letter-spacing for hero statements to create a "magazine" feel.
- **Title & Body (Inter):** The workhorse. `inter` provides maximum legibility for clinical descriptions. Ensure `body-lg` (1rem) has a generous line-height (1.6) to provide breathing room.
- **Labels (Plus Jakarta Sans):** Used for micro-copy and eyebrow headers. These should often be in all-caps with a `0.05rem` letter spacing to feel "designed" and intentional.

---

## 4. Elevation & Depth: Tonal Layering

In this system, depth is a feeling, not a shadow. We achieve hierarchy by stacking surfaces.

### The Layering Principle
Instead of a shadow, place a `surface_container_lowest` (Pure White) card on top of a `surface_container_low` (Light Blue-Grey) background. This creates a soft, natural lift that mimics fine paper stocks.

### Ambient Shadows
Shadows are reserved for floating elements (e.g., Modals or Primary CTAs).
- **Formula:** Large blur (30px–60px), ultra-low opacity (4%–6%).
- **Tint:** The shadow color must be a tinted version of `on_surface` (a deep navy), never a generic neutral grey.

### The "Ghost Border" Fallback
If accessibility demands a container definition, use a **Ghost Border**. Apply the `outline_variant` token at **15% opacity**. This provides a hint of a boundary without breaking the "No-Line" rule.

---

## 5. Components: The Primitive Set

### Buttons
- **Primary:** Linear gradient (`primary` to `primary_container`), `md` (0.75rem) corner radius. Use `on_primary` (White) text.
- **Secondary:** Surface-tinted. Background `primary_fixed`, text `on_primary_fixed`. No border.
- **Tertiary:** Text-only using `primary` color with a `0.5rem` hover state background of `primary_container` at 10% opacity.

### Cards
Forbid divider lines. Separate header, body, and footer content using the **Spacing Scale** (e.g., 24px vertical padding). Cards should use the `surface_container_lowest` background to "pop" against the `surface` page background.

### Input Fields
Soft, approachable, and high-contrast. Use `surface_container_highest` for the input background. On focus, transition to a `ghost-border` of the `primary` color. Labels must use `label-md` (Plus Jakarta Sans) positioned above the field.

### Specialized Component: The "Insight Grid"
To mimic the editorial look of the blog section, use asymmetric grid spacing. Image containers should have a `lg` (1rem) radius and sit slightly offset from their text descriptors, creating a sense of motion and high-end curation.

---

## 6. Do’s and Don’ts

### Do
- **Do** use massive white space between major sections (e.g., 160px vertical padding).
- **Do** overlap images and text containers by 20–40px to create a sophisticated, custom-coded feel.
- **Do** use `primary_container` for the footer background to ground the application in the brand’s core color.

### Don’t
- **Don't** use 100% opaque black for text. Always use `on_surface` (#0d1c2e) for a softer, more professional contrast.
- **Don't** use default browser "Blue" for links. Use the `primary` token.
- **Don't** use sharp 90-degree corners. Everything must follow the **Roundedness Scale**, typically defaulting to `md` (0.75rem) for a friendly yet clinical touch.