THE ARCH COLLECTIVE - website
Open index.html to view. To host: upload this whole folder (GitHub Pages / Cloudflare Pages).

COLOURS (brand guidelines v2): warm white #FBFAF9, cream #FFF8DE, terracotta #911700. Nothing else.

ADDING TO THE PORTFOLIO (the "What we do" tabs)
  Open portfolio.js. Each category is one block. To add a photo: save it in the matching assets/ folder and add one line
  to that category's items (instructions are at the top of the file). To add a video, use a small .mp4 plus a poster image.

FORMS (enquiry pop-up + job applications)
  Both save to a Google Sheet AND arrive as an email. Setup: apps-script/Code.gs (steps are in the comments there / in the chat).
  Then paste the web app URL into config.js (formEndpoint). Until then, the forms open an email draft instead.

JOB ROLES  index.html > "Careers": each role links to application.html?role=... (host-team, art-director, strategist, other).
FOLDERS    assets/site (hero, logo), tables, floral, events, styling, spatial, brand, hospitality

ROUND 1 CHANGES
 - What we do: moving picture tiles (cover picture per category in portfolio.js); clicking a tile opens its description + pictures/videos.
 - Careers: homepage = picture + button -> careers.html (intro + roles) -> job-host-team.html / job-art-director.html (Apply now) -> application.html -> "email your CV and portfolio" step.
   The job description wording is a DRAFT: replace it with the client's own text.
 - How we work: picture + button that reveals the steps. Red lines and caption boxes removed. Strategist role removed.
