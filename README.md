# Igikoni

A multi-page recipe website built with Next.js, TypeScript and Tailwind CSS. Data: DummyJSON.

Author: Kersy Merissa
Live site: https://igikoni-next.onrender.com

## Run locally
    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start   # production

## Route map
| Route | Build output | Why |
|---|---|---|
| / | Static, refreshed hourly | cached fetch |
| /about | Static | no data |
| /favourites | Static | data is loaded in the browser |
| /recipes | Dynamic | reads searchParams |
| /recipes/[id] | SSG | generateStaticParams (first 30) |
| /tags/[tag] | Dynamic | no generateStaticParams |
| /meals/[type] | Dynamic | no generateStaticParams |

## Client components
| File | Why |
|---|---|
| NavLinks.tsx | usePathname for the active link |
| FavouriteButton.tsx | click and localStorage |
| FavouritesList.tsx | reads localStorage, then fetches in the browser |
| SearchBox.tsx | router.push on submit |
| ServingsCalculator.tsx | state for + and - |
| error.tsx | error boundaries must be client components |

## Favourites
Only ids are saved in localStorage. The favourites page fetches each recipe from
DummyJSON in the browser, so no Route Handler is needed.
