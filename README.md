
### Umar Rg

A responsive NFT gallery application built with **Next.js 13+**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.
It features a beautifully designed explore page, detailed NFT modals, and smooth animations throughout the user experience.


### Features Completed

#### NFT Gallery Page (`/explore`)

* Responsive grid layout displaying NFT cards
* API integration: fetches data from `http://localhost:3002/api/creations/explore`
* NFT cards display image, creator name, title, and category
* Mobile-first responsive design using Tailwind CSS
* Smooth hover effects and interactions

#### NFT Detail Modal

* Modal opens on card click, showing full NFT details
* Uses Next.js intercepting routes for clean and shareable URLs
* Accessible with ESC key and background click to close
* Displays full image, title, description, and creator info

#### Bonus Features

* Loading skeletons while fetching data
* Framer Motion animations for smooth transitions and interactions
* SEO optimization with appropriate meta tags and `Head` configuration
* Error handling with user-friendly messages and retry options


To run the project, use PNPM
