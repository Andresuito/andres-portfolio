# Why I stopped using Resend

I moved my email to Cloudflare because I do not send a huge amount of emails. Resend is good, so this is not a complaint. At my size, the number is simply smaller on the other side.

## Cloudflare costs less at small volume

Email Sending comes with the Workers Paid plan: $5 a month, 3,000 emails included, then $0.35 for every 1,000. Resend Pro is a flat $20 for 50,000. At 10,000 emails a month, that is $7.45 against $20.

![Mail belts for Cloudflare Email Sending and Resend at 10,000, 50,000 and 100,000 emails a month, each ending in a pile of coins for its monthly price](diagram:email)

Every belt ends at its monthly bill. One coin is $5, and a red dot marks the cheaper pile.

## It sits next to everything else

Your app, your files, your DNS and now your email, all in one place. A Worker sends mail through a binding, so there is one less service to wire up.

## Look at the daily limit too

The monthly price is only half of it. Resend's free plan stops at 100 emails a day, while Pro has no daily limit. Cloudflare does not publish a fixed number: a new account starts with a conservative daily quota that grows with your sending reputation, and you can ask for more. If you send in bursts, check that cap before you move.

## Resend is still good

Send more and Resend gets cheaper. Its flat $20 beats Cloudflare above about 46,000 emails a month, and its 100,000-email tier is $35 against $38.95. Cloudflare's email sending is also still in beta. Run your own numbers before you move.
