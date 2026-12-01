# Github Classroom Replacement - Backend Repo
_originally created by Edward Mercado, Kammy Lam, and Johnny Wu_

## What is this repository?
This is the frontend repository for Whalen's replacement of Github Classroom. Before it was taken down, it was a platform where teachers could assign projects with template repositories to students, and track their progress. However, Microsoft discontinued the service leading into the 2026 school year. This recreates Github Classroom, so we can continue using it.

## Installations
Before installation, you should probably have the following (which are important, general JS modules):

1) NodeJS (version 24.22.0): Javascript environment, to run Javascript on your device.
2) NPM, or Node Package Manager (version 11.19.1): Package manager for Node, so that we can install more stuff.

Project Specific Installations:
1) Vite (version 8.4.0): Very basic web framework.
2) Vue (version 3.5.46): Web framework built off of Vite, which is used for more complex webapps, allowing routing and componentized architecture.
3) Nuxt (version 4.7.1): Higher-level web framework built on Vue, has a lot of useful features which are necessary in larger projects (automatic routing, automatic imports, etc.).
4) TailwindCSS (version 4.3.5): CSS Library built on utility classes that makes CSS much quicker to implement.
5) DaisyUI (version 5.8.3): Adds a lot of useful components built off of Tailwind utility classes, that you can copy and paste for the future. I have personally not used any yet, but they are certainly helpful if you want quicker CSS (assuming you aren't vibe coding it :/).
6) Pinia (version 4.1.0): Allows stores for your webapp, which helps you avoid using _emits_ and _props_ endlessly to pass variables between components.

## How to Run the Project
If you already know Nuxt, this should be trivial. However, in case you need reference:

```
cd frontend
npm i 
npm run dev
```

This opens your development server, so you can visualize your CSS, test API calls, etc.

## Basic Directory Structure

```
frontend/
├── app/
    ├── assets/main.css
    ├── components/
        ├── assignments/
        ├── classes/
    ├── layouts/
    ├── pages/
        ├── classes/
            ├── [class_id]
                ├── assignments/[assignment_id].vue
                ├── index.vue
            index.vue
        index.vue
        index.vue
    app.vue
├── public/
├── nuxt.config.ts
├── ...
```

There are many more files, but these are the ones you should know. <br>
- `(any unmentioned files)`: Package/dependency management. You can ignore this while programming.
- `nuxt.config.ts`: Used for project configuration. Remember to edit things here if you need to edit/add/remove plugins.
- `public`: Used for images/sounds that should be available to the user. If you are to add more images or sounds, put them in subfolders (`public/images/` or `public/sounds/`).
- `app/`: The second highest level of the project, where you store all pieces of your app.
    - `assets/main.css`: While we use TailwindCSS for the project, this is where you should import TailwindCSS itself, your font classes, etc.
    - `components/`: This is where you keep different Vue components, as these projects are heavily modular. Within `components/`, I store the components for the route `/classes/*` under classes, and `/assignments/*` under assignments. 
    - `layouts/`: This is where you keep your layouts, which persist on the screen throughout page changes. For example, a website's navigation bar should be in the layout, as you use it regardless of what page you are on.
    - `pages/`: This is where you keep the top-level files for each page. Nuxt scans through these routes automatically and builds the pages off of the file names. File names in `[brackets]` are the route arguments. For example, `pages/classes/[class_id]/index.vue` is the file loaded when the user goes to the `/classes/2/`. In this case, 2 is the id for the class.

If you have more Nuxt confusion, read the documentation at `https://nuxt.com`. The documentation and devtools for Nuxt are great.

## How do the API calls work?