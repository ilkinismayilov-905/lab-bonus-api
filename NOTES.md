# Notes: my backend design log

**Live URL (Vercel):** Not deployed yet.

## 1. The GET handler

`route.js` files inside the `app` folder become backend endpoints in the App
Router. The folders `api/users` map to the URL `/api/users`, and the exported
`GET` function answers GET requests for that URL.

I confirmed it by opening/requesting `/api/users` directly and seeing the seeded
users as raw JSON before checking the main page.

## 2. The POST handler

The request body arrives as a stream, so `request.json()` has to be awaited
before the route can use the submitted data. The new user's `id` comes from
`crypto.randomUUID()`, which gives each card a unique stable identifier.

On success the route returns `201 Created`, because the POST created a new user.

## 3. The shared array

Both handlers import the same `users` array from `app/data/users.js`. That module
is loaded into server memory, so `GET` reads the same array that `POST` pushes
into.

Added users disappear after a dev server restart because they only lived in
memory. Restarting the process clears that memory and loads the original seeded
array again.

## 4. Validation

Before saving, `POST` checks that `name`, `imageUrl`, and `description` are all
present after trimming. If a required field is missing, it returns a JSON error
with status `400`, and the frontend shows that failed server response as a form
error.

## 5. The persistence question (and the bonus)

I did not wire a database for this lab. To make users survive a restart, I would
replace the in-memory array writes with database reads and inserts, for example
using a `users` table in Supabase or another hosted database.

The frontend would not need to change, because it already talks only to
`/api/users`. That clean API boundary lets the backend storage change without
changing the page or form.
