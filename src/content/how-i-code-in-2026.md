# How I code in 2026

I barely write code line by line anymore. I write intent, read diffs and decide what stays. It took me a while to say that out loud without feeling like I was cheating.

![My setup, exploded: me, T3 Code, the agents (Opus, Sonnet, Codex and Haiku), Linear and GitHub, and Cloudflare](diagram:stack)

## Everything runs through T3 Code

Each task is a thread, and each thread gets its own git worktree. Behind a thread there is an agent. Most days that is Claude Code on Sonnet 5.5. When a job is big, I hand it to Opus 5.5. Codex takes the audits and a few focused jobs. Haiku 5.5 shows up as a subagent for quick lookups, like reading docs or checking an API. I care about the diff, not the logo.

## Big jobs get split

When something is too large for one thread, an Opus thread becomes the orchestrator. It writes the plan and hands each piece to its own child thread, all in parallel. One of those jobs fanned out into about a dozen children in a single day, each owning one area, each in its own worktree.

![Master and three worktrees, each with an agent that is working, waiting on me or merged](diagram:worktrees)

A bubble with three dots means an agent is working, a question mark means it is waiting on me, and happy eyes mean it merged. My limit is about three threads at once. Past that I stop reviewing and start approving, which is the one thing I promised myself not to do.

## The repo says no for me

Agents are fast and confident, which is exactly why the repo has to be the one that pushes back. Lint, format and typecheck have to pass before anything lands. My bigger repos also carry an `AGENTS.md` and a few local skills, so an agent learns the house rules once instead of every time.

## A factory made of scheduled tasks

![A belt of four scheduled tasks (triage, worker, PR review, CI fixer) that ends at me](diagram:factory)

T3 Code can run a prompt on a clock or when a webhook fires. I built a small pipeline out of five of them. One triages every new issue. One wakes up every hour and takes a single issue that is marked ready. One reviews each pull request, and one steps in when CI goes red. The fifth tidies things up once a week.

The worker has strict rules. It does one task per run, on its own branch and in its own worktree, and it opens a pull request. It never merges, force-pushes or touches production. If a review sends its work back, it gets one automatic attempt to fix it. After that the pull request is marked blocked and waits for me. I merge.

They are switched off at the moment while I tune them. It is still an experiment.

## How it feels

- **Faster**, obviously. That part is boring now.
- **Quieter.** Less typing, more reading. My day is mostly judgment.
- **A little grief** for the craft. I liked the part where my hands knew the answer.
- **Taste matters more.** Anyone can get code. Knowing what to say no to is the job.
