# AI Game Copyright Checker - Design Guidelines

## Design Approach
**Utility-Focused Application** with clean, minimal aesthetics. This is a single-purpose tool where clarity and ease of use are paramount. The design should feel modern and trustworthy while maintaining simplicity.

## Typography
**Primary Font Family:** Poppins (Google Fonts)
- Headings: Poppins, 600 weight
- Body text: Poppins, 400 weight
- Button text: Poppins, 500 weight
- File information display: Poppins, 400 weight

**Hierarchy:**
- Main title: 32px (mobile: 24px)
- Subheading/instructions: 16px (mobile: 14px)
- Button text: 16px
- File details: 14px
- Result message: 18px (mobile: 16px)

## Layout System
**Container Structure:**
- Centered card-based layout with single column
- Maximum width: 500px for the main upload card
- Spacing units: Use consistent 16px, 24px, 32px increments
- Padding: 32px inside main card (mobile: 24px)
- Margin: 48px vertical spacing between elements (mobile: 32px)

**Viewport:**
- Full-height centered layout using flexbox
- Card should be vertically and horizontally centered
- Responsive breakpoint at 768px for mobile optimization

## Component Library

### Upload Form Card
- Centered card with generous padding (32px)
- Custom box-shadow for depth (use multiple layers for soft, modern shadow)
- Rounded corners: 12px border-radius
- Contains all upload interactions in single contained unit

### File Input Area
- Custom-styled file input with clear visual affordance
- Display selected filename prominently
- Display file size in human-readable format (KB/MB)
- File type restrictions: .zip, .rar, .apk only
- Visual feedback on file selection

### Progress Bar
- Horizontal progress indicator
- Smooth animation during upload process
- Height: 8px
- Rounded ends (border-radius: 4px)
- Animated fill from 0% to 100%
- Display during upload, hide when complete

### Primary Button ("Check Copyright")
- Full-width within card
- Height: 48px
- Border-radius: 8px
- Poppins font, 500 weight, 16px
- Smooth hover transition (transform: translateY(-2px))
- Disabled state when no file selected
- Active state with slight scale effect

### Result Display
- Clear visual indicator with icon
- Success state: ✅ "No copyright issues found"
- Warning state: ⚠️ "Possible copyrighted assets detected"
- Message text: 18px, center-aligned
- Generous padding around message: 24px

### Secondary Button ("Check Another File")
- Outlined style (transparent background with border)
- Same dimensions as primary button
- Appears only after result is shown
- Resets form state without page reload

## Background Treatment
**Gradient Background:**
- Full-viewport gradient background
- Smooth, modern gradient (avoid harsh transitions)
- Creates visual interest without competing with content
- Remains static (no animations)

## Interaction States

### Hover States
- Buttons: Subtle elevation with translateY(-2px)
- Transition duration: 200ms ease
- Cursor changes to pointer on interactive elements

### Active States
- Button press: Slight scale down (transform: scale(0.98))
- Quick transition: 100ms

### Loading State
- Progress bar animates smoothly
- Button shows loading indicator or disabled state
- Prevent multiple simultaneous uploads

### Error States
- Display clear error messages for:
  - Invalid file type
  - File too large
  - Upload failure
- Error text in warning style

## Responsive Design
**Mobile (< 768px):**
- Card width: 90% of viewport with max 400px
- Reduced padding: 24px
- Smaller font sizes as specified
- Touch-friendly button sizes (minimum 44px height)
- Vertical spacing reduces to 24px

**Desktop (≥ 768px):**
- Fixed card width: 500px
- Full specified padding and spacing
- Hover effects enabled

## Visual Polish
- Smooth transitions on all interactive elements (200ms)
- Consistent border-radius throughout (8px for buttons, 12px for cards)
- Box shadows for depth perception
- No distracting animations beyond necessary feedback
- Focus states for accessibility (subtle outline on interactive elements)

## Images
**No hero image required.** This is a utility application where the upload form is the primary focus. The gradient background provides sufficient visual interest without imagery.