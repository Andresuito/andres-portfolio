# The stack I keep coming back to

Six web projects, one stack. I keep it for two reasons: it is well documented, and it is fast without much effort. This is all of it, from the top layer down.

## TanStack for the app

Start, Router, Query and Form. One family, designed to fit together, with docs that answer the question you actually have.

## React for the screens

Everything else in the stack speaks it, and every problem you hit has already been solved by someone.

## TypeScript so mistakes show up early

Most bugs turn into a red line in the editor. If you want to be early, try tsrs, the Rust port of the compiler.

## Vite+ and pnpm for the tooling

Vite+ runs dev, build, lint and format from one place, and it is quick. pnpm installs fast and keeps your dependencies honest.

![A circuit board with TanStack Start as the processor, wired to Vite+, TypeScript, tsrs, React, Tailwind, TanStack Router and Query, Cloudflare and Drizzle](diagram:projects)

Start is the processor. Everything else is a chip you solder on when you need it.

## Tailwind and shadcn for the looks

Style next to the markup, no class names to invent, and real components that live in your own project.

## Cloudflare to put it online

Workers for the app, R2 for the files. One command and it is live.

## Drizzle for the data

Typed queries that read like SQL, added only when a project needs a database.
