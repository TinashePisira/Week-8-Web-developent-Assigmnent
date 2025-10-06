WEB site URL: malariadepartmenttinashepisira.netlify.app


Malaria Dynamics Dashboard
This project is a multi-page web application designed to demonstrate front-end development principles, including separating concerns (HTML, CSS, JavaScript) and implementing interactive features like client-side routing, function scope demonstrations, and CSS transitions/animations.

The core theme is a dashboard for monitoring and tracking malaria dynamics and case reporting.

🚀 Key Features
The application showcases several core front-end concepts:

Client-Side Page Routing: The navigation bar allows switching between five distinct sections (Home, About, Services, Contact, Gallery) without a page reload, using URL hashes and JavaScript logic (script.js) to manage section visibility.

CSS Transitions & Keyframe Animations:

Interactive Transitions: Hover effects on the "Support Our Efforts" button and the "Weekly Case Summary" card (.case-card-transition) use CSS transitions for visual feedback.

JS-Triggered Animations: The High Alert Status button uses JavaScript to toggle a CSS class (.alert-pulse) which triggers a continuous keyframe animation on the alert icon.

Modal Slide-In: The "Report New Case" modal uses a CSS keyframe animation (slide-in-fade) triggered by JavaScript class addition for a smooth presentation.

JavaScript Scope and Functions (Demos): The home page includes a dedicated section demonstrating core JavaScript concepts:

Global Scope: Modifying a global variable (globalAlertStatus) via a function call.

Parameters & Return: Calculating a simplified Reproduction Rate (R 
0
​
 ) using input parameters and returning a formatted result.

Reusability: Using a dedicated function to format case counts.

📂 File Structure
File

Role

Description

index.html

Structure (HTML)

Defines the content, layout, page sections, and navigation. It links to the external CSS and JavaScript files.

styles.css

Presentation (CSS)

Contains all custom styling, including layout rules for page switching (.content-section), and the definitions for all transitions and keyframe animations (.donate-button, .alert-pulse, .report-modal).

script.js

Logic (JavaScript)

Implements the interactive behavior: client-side routing, the three JS function demonstrations (scope, R 
0
​
  calculation), and the event listeners that trigger the CSS animations and modal management.

🛠️ Technology Stack
HTML5: Semantic markup for structure.

CSS3: For custom animations, transitions, and layout overrides.

Tailwind CSS: Used for utility-first styling to create a responsive and modern aesthetic.

Vanilla JavaScript: Used for DOM manipulation, routing, state management, and running the code demonstrations.