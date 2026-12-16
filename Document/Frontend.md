## Frontend AI Declaration

The frontend is built using `vite + react-ts + tailwindcss + shadcn` tech stack. The majority of UI logic, `.tsx`-files, is built utilizing schools Microsoft Copilot access and some are taken from `shadcn` [here](https://ui.shadcn.com/).

---

## Structure

The `hooks/` directory contains the UI logic and application logic interface, and communicates with the backend through the `api/` layer, which has the routes to backend api-calls. The `services/` directory contains the helper functions for fetching data through various methods `GET`, `POST`, `PATCH`, `DELETE` and has the JWT token localstorage handlers. `components/`-directory contains the individual UI elements of the `pages/`, and should be reusable elements of UI. 

Due to the addition of `shadcn` elements, the structure contains additional `lib/` and `components/ui/` folders that are related to how the shadcn elements are used within the Frontend app.

The frontend folder structure:

```
$ tree -I node_modules Frontend/
Frontend/
├── components.json
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── public
│   ├── favicon.svg
│   └── icons.svg
├── README.md
├── src
│   ├── api
│   │   ├── authApi.ts
│   │   ├── eventApi.ts
│   │   ├── ticketApi.ts
│   │   └── userApi.ts
│   ├── App.css
│   ├── App.tsx
│   ├── assets
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── backupapp.css
│   ├── components
│   │   ├── app-sidebar.tsx
│   │   ├── card-standard-4.tsx
│   │   ├── Card.tsx
│   │   ├── right-sidebar-tabbed.tsx
│   │   └── ui
│   │       ├── alert.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       ├── sidebar.tsx
│   │       ├── skeleton.tsx
│   │       ├── tabs.tsx
│   │       ├── textarea.tsx
│   │       └── tooltip.tsx
│   ├── hooks
│   │   ├── useAuth.ts
│   │   ├── useEvent.ts
│   │   ├── use-mobile.ts
│   │   ├── useUpdateProfile.ts
│   │   └── useUser.ts
│   ├── index.css
│   ├── lib
│   │   └── utils.ts
│   ├── main.tsx
│   ├── pages
│   │   ├── LoginPage.tsx
│   │   ├── MainPage.tsx
│   │   ├── ManageEventPage.tsx
│   │   └── RegisterFormPage.tsx
│   ├── services
│   │   └── utils.ts
│   └── types
│       └── models.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```


