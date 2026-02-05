# Design Brief: Kursverwaltungssystem

## 1. App Analysis
- **What this app does:** A comprehensive course management system for educational institutions to manage courses, instructors, participants, rooms, and registrations
- **Who uses this:** Administrative staff at training centers, schools, or continuing education institutions
- **The ONE thing users care about most:** Quick overview of all courses and easy registration management
- **Primary actions:** Create/edit courses, manage instructors, register participants, assign rooms, track payments

## 2. What Makes This Design Distinctive
- **Visual identity:** Professional academic feel with deep indigo accents, clean data tables, and subtle card shadows
- **Layout strategy:** Tab-based navigation with a hero stats section showing key metrics at the top
- **Unique element:** Colored status badges for payment status and course capacity indicators

## 3. Theme & Colors
- **Font family:** Plus Jakarta Sans - professional, modern, excellent readability
- **Google Fonts URL:** https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap
- **Why this font:** Professional without being sterile, excellent for data-heavy interfaces

- **Color palette:**
  - Primary: hsl(234, 89%, 54%) - Deep indigo for professionalism
  - Primary foreground: hsl(0, 0%, 100%)
  - Background: hsl(220, 20%, 98%) - Warm off-white
  - Card: hsl(0, 0%, 100%)
  - Accent: hsl(234, 89%, 96%) - Light indigo for hover states
  - Success: hsl(142, 71%, 45%) - For paid status
  - Warning: hsl(38, 92%, 50%) - For pending status
  - Destructive: hsl(0, 84%, 60%) - For unpaid/delete

## 4. Mobile Layout
- **Layout approach:** Single column with collapsible sections
- **What users see:** Header → Stats cards (2x2 grid) → Tab navigation → Data table (scrollable)
- **Touch targets:** Minimum 44px height for all buttons and table rows

## 5. Desktop Layout
- **Overall structure:** Full-width with max-width 1400px centered
- **Section layout:** Stats row (4 cards) → Full-width tab content with tables
- **Hover states:** Row highlighting, button color transitions

## 6. Components
- **Hero KPI:** Total active courses with participant count
- **Secondary KPIs:** Instructors count, Participants count, Rooms available, Upcoming registrations
- **Tables:** One for each entity (Courses, Instructors, Participants, Rooms, Registrations)
- **Primary Action Button:** "Neu hinzufügen" button in each tab to add new items

## 7. Visual Details
- Border radius: 12px for cards, 8px for buttons
- Shadows: 0 1px 3px rgba(0,0,0,0.08) for cards
- Spacing: 24px padding in cards, 16px gap between elements
- Animations: 150ms ease-out for hover transitions

## 8. CSS Variables
```css
:root {
  --font-sans: 'Plus Jakarta Sans', sans-serif;

  --background: 220 20% 98%;
  --foreground: 234 20% 15%;

  --card: 0 0% 100%;
  --card-foreground: 234 20% 15%;

  --primary: 234 89% 54%;
  --primary-foreground: 0 0% 100%;

  --secondary: 234 20% 95%;
  --secondary-foreground: 234 20% 25%;

  --muted: 220 15% 92%;
  --muted-foreground: 220 10% 45%;

  --accent: 234 89% 96%;
  --accent-foreground: 234 89% 40%;

  --destructive: 0 84% 60%;
  --destructive-foreground: 0 0% 100%;

  --success: 142 71% 45%;
  --success-foreground: 0 0% 100%;

  --warning: 38 92% 50%;
  --warning-foreground: 0 0% 100%;

  --border: 220 15% 90%;
  --input: 220 15% 90%;
  --ring: 234 89% 54%;

  --radius: 0.75rem;
}
```
