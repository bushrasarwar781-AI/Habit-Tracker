# ANSWERS

## 1. How to Run

### Local Run

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

No package installation is required because the application uses only HTML, CSS, and JavaScript.

### Deployment

GitHub Pages URL:

(Add deployed URL here if available)

---

## 2. Stack & Design Choices

### Why I Chose This Stack

I used Vanilla HTML, CSS, and JavaScript because the project requirements can be implemented without additional frameworks. This approach keeps the project lightweight, easy to understand, and simple to run on any machine without a build process.

### Design Decision 1

I highlighted today's column in the weekly grid so users can immediately identify the current day. Since habit tracking is focused on daily progress, this helps users quickly understand where they should record today's activity.

Affected Area:
Weekly habit grid.

### Design Decision 2

I used a table-style layout instead of a list layout because habits and days naturally form rows and columns. This makes it easier to compare progress across multiple habits and multiple days at a glance.

Affected Area:
Main tracking section of the application.

---

## 3. Responsive & Accessibility

### Responsive Behavior

On a 360px mobile screen:

* The weekly grid becomes horizontally scrollable.
* Controls wrap onto multiple lines when needed.
* Users can still access all functionality without content being cut off.

On a 1440px laptop screen:

* The full weekly grid is visible.
* All controls fit comfortably on one line.
* More whitespace improves readability.

### Accessibility Consideration Implemented

I used clear button labels and visible interactive controls so users can easily understand each action.

### Accessibility Consideration Not Fully Implemented

I did not implement advanced screen-reader announcements for habit completion changes. Given additional time, I would add ARIA attributes and screen-reader feedback for state updates.

---

## 4. AI Usage

### Tool Used

ChatGPT

### How AI Was Used

1. Suggested the overall project structure.
2. Helped design the data storage approach using Local Storage.
3. Helped implement week navigation logic.
4. Helped implement streak calculation logic.
5. Helped generate the initial HTML, CSS, and JavaScript structure.

### Change Made to AI Output

The initial suggestion used a fixed-width layout for the tracking grid. I modified the design to use horizontal scrolling for smaller screens. This allows the application to remain usable on narrow mobile devices without breaking the layout.

Reason:
The assessment specifically requires responsive behavior across different screen sizes.

---

## 5. Honest Gap

One area that could be improved is the streak visualization. Currently, streaks are shown only as numbers.

If I had another day to work on the project, I would add visual indicators such as progress bars, streak badges, and completion statistics to make user progress easier to understand at a glance.

I would also improve accessibility by adding ARIA labels and better keyboard navigation support.
