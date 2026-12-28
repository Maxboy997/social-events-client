# ForHumanity

Find, organize and join community service events in your neighbourhood.

**Live site:** [https://your-vercel-url.vercel.app](https://social-events-client-delta.vercel.app/)

## Features

- Register and log in with email and password, or with GitHub
- Create community events with a type, location, date and photo. Past dates are rejected.
- Browse upcoming events. Past events are hidden automatically.
- Join events and see them in one list, sorted by date
- Edit and delete only the events you created, checked on the server with a JWT
- Update your name and profile photo
- Light and dark themes
- Success and error messages, with loading skeletons for event cards

## Tech

Next.js 16 (App Router), TypeScript, Tailwind CSS, DaisyUI, Better Auth, Express, MongoDB Atlas, jose

## Repositories

- Client: https://github.com/Maxboy997/social-events-client
- Server: https://github.com/Maxboy997/social-events-server

## Run locally

1. Clone both repositories and run `npm install` in each.
2. Add `.env.local` to the client and `.env` to the server, using the variable names in the deployment notes.
3. Start the server with `npx nodemon index.js` and the client with `npm run dev`.
