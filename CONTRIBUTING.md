# Contributing to coda

Thanks for helping! Contributions in English or French are welcome.

## Report a problem or suggest an idea

Open an [issue](../../issues) that clearly describes the problem or the idea. Please check first that a similar issue does not already exist.

## Propose a change

1. Fork the repository and clone it.
2. Install and start the app: `npm install` then `npm run dev`.
3. Create a branch from `main`: `git checkout -b my-change`.
4. Make your changes in small commits with clear messages.
5. Run `npm run lint` and `npm run build` to check nothing is broken.
6. Push your branch and open a pull request to `main` explaining what you changed and why.

## Write a lesson

Each lesson is one TypeScript file in `src/lessons/`. Look at `01-first-component.ts` for a complete example.

1. Copy an existing lesson to a new file, for example `03-lists.ts`.
2. Give it a unique `slug` (it becomes the URL `/learn/<slug>`), a title, a summary, a level and a duration.
3. Write its `steps`. Each step has:
   - `body`: the explanation, in Markdown. Keep it short: one idea per step.
   - `starterCode`: the code shown in the editor when the step opens.
   - `checks`: the goals. The `has(label, pattern)` helper passes when the code matches a regular expression (comments and extra spaces are ignored). For anything more complex, write your own `test(code)` function.
   - `hint` (optional): a nudge shown when the learner asks for help.
4. Register the lesson in `src/lessons/index.ts`, in the order learners should follow.
5. Try it in the browser: make sure each goal turns green with a correct answer and stays grey with a wrong one.

## Good practices

- One pull request = one topic.
- Never commit secrets (passwords, API keys, `.env` files).
- Be kind and respectful in discussions.

By contributing, you agree that your work is published under the project's [MIT license](LICENSE).
