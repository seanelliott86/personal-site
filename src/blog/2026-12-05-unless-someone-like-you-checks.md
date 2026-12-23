---
title: Unless someone like you checks
description: Three manual accessibility checks that show you care a whole awful lot
hero: /assets/uploads/jakub-zerdzicki-tb7ann4bltq-unsplash.jpg
heroAttribution: Photo by <a
  href="https://unsplash.com/@jakubzerdzicki?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Jakub
  Żerdzicki</a> on <a
  href="https://unsplash.com/photos/hand-writing-a-checklist-in-a-notebook-TB7aNN4blTQ?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
date: 2026-12-23T22:54:00.000+11:00
tags:
  - post
---
Over a year ago I was asked to organise a dojo at work about web accessibility—there was going to be a whole string of dojos run on different subjects. 

It was going to be a great opportunity to get more engagement in accessibility and also do some presenting to my peers. There was one problem, I needed to work out what to present without trying to cover all of accessibility!

I attended the very first dojo on Test Driven Development (TDD), I participated, managed to take some notes about how it was run. I left knowing a little more TDD and some ideas to help me start planning out the accessibility session... But then sometimes life happens.

The start of this year until like mid July my dad became really unwell—its a long story best left for another time. But things go so serious I had to push back on the accessibility dojo and even working 5 days a week. 

I remember having the call with my engineering lead whilst at the hospital one day. I stepped out of dads room in the few moments between visits from the doctors and specialist. I needed to find some reception, let dad rest, get some fresh air, a little sun and have a call about my lack of availability to commit to the dojo. 

"Family comes first", I was told and Im very thankful I was given the space at the time to do what I needed— dad is 1000% better still dealing with some health issues but soooo much better.

The dojo though, always lingered in the back of my skull. Some time around that moment in my family's life, when I wasnt at the hospital with dad and catching up on precious moments with my daughter. We were sitting on the lounge, having a cuddle, watching a movie and I found a hook for what would be part of the accessibility dojo.

## The 2026 WebAIM Million results

Around the same time WebAIM released the [2026 results of the top one million home pages](https://webaim.org/projects/million/), the results showed:

* 96% of home pages had detectable failures
* 56 million distinct errors across the million pages

These are only the failures that automated tools can find, oh and worst of all... the results are going backward. 

In 2020, 98% of homepages had detectable errors, last year it was 94%. This years result has seen a reverse six years of small improvements.

From the scan six error types make up 96% of all errors detected, and they've been the same error types for seven years. 

* low contrast text
* missing alt text
* missing labels
* empty links
* empty buttons
* missing language

These are easy detectable things and the numbers are getting worse. Why? 

Some people attribute it to AI shipping more code then us flesh bags ever could—I tend to agree. While yes its good to get more out the door faster, we don't tend to talk about or track what problems are created at this new warp speed we have found.

And its not a tooling problem, we have the tools. If you were to pick any tool that does automate accessibility scans, they all would catch these six error types. So the problem isn't that we can't find them. 

Maybe its that nobody is looking... or worse no one cares.

Which brings me back to the hook.

## Unless someone like you cares a whole awful lot, nothing is going to get better. It's not.

The quote is from The Lorax by Dr. Seuss. 

My daughter and I were watching the Lorax singing away to songs like 'Thneedville' or her favourite 'How bad can I be'. We have seen this move a lot but that day the quote hit me. It carries so much weight in the context of the movie—and the book obviously. And by gum it also works really really really well for accessibility.

The quote attached itself firmly to an idea sometime later when an email popped into my inbox. 

A business was smugly announcing "we have launched a new website... and its accessible... lavish us with attention and praise". 

When I see that sort of thing and I cant help myself, its like a red rag to a bull. I've gotta go check that claim then loudly rant to my wife from across the room, holding my laptop overhead pointing at the screen with my 'see its not accessible face' when I find the easy accessibility issues.

But this time, while checking the site's claim, I started taking note of the things I always check and rant about.

I call the things I check **The Lorax Test**, a test that consists of three checks:

1. **Keyboard**. Can you use the page without a mouse?
2. **Zoom and text resize**. Does the page still work when you make things bigger?
3. **Forms**. When a form submit errors, does it tell you what went wrong, and where?

I've not invented anything new. I just named my regular checks with something memorable because that quote wouldn't leave my head.

Each check takes very little time. Two minutes at most.

They start off very easy and get only slightly more complex towards the end.

So let me explain each check.

## 1. Keyboard

Keyboard accessibility is one of the most important parts and so often the thing that goes very wrong. When I check a website, the very first thing I do is just start tabbing you will be amazed how bad things can be on what appear to be decent sites.

Some users heavily rely on a keyboard, others might use a switch device instead of a keyboard. Screen reader users primarily use keyboard interaction to navigate websites.

For this check with one finger pressing `tab` and you can check four things:

1. Can all interactive elements receive keyboard focus?
2. Does the focus order make sense?
3. Can you see focus for all interactive elements?
4. Are there no keyboard traps?

If you can't get to an interactive element, uhoh... neither can someone using a switch device.

Can't see where focus is while you're tabbing? Oh shiiiit, that makes things way harder for everyone.

Thats it. Tabbing, simple right!

## 2. Zoom and text resize

Now I'm ancient enough to have designed and built websites for 800×600 screen sizes and with fixed font sizes.

That was back in the dark days when Internet Explorer 6 ruled the world, there was no concept of responsive websites.

Thankfully things have changed. [Internet Explorer is dead](https://rip.so/internet-explorer.html) and responsive design is a thing.

Websites now need to respond to users preferences. This could be screen size, font size or other preferences. With all the features available now in frontend it should be a crime not to be responsive.

When a webpage isn't adaptable, users can be blocked from accessing content in a way that works for them.

My dad is a prime example. He's old, he wears glasses, he's got his phone's font size set so large that even with my 'good' eyesight, I feel like I need to hold his phone at arm's length to use it.\
\
"I used to have good eyesight, but then age changed what "good" was. Now what I got isnt good anymore, and small text is hard to read..."

![Abe from The Simpsons pointing with a stern expression saying "and it'll happen to you!"](/assets/uploads/it-will-happen-to-you.jpeg)

But for dad, that font size is perfect.

That's the whole point. The website should adapt to the person using it, not the other way around.

For this check, hold `Command` on macOS or `Control` on Windows and press `+` to zoom in. Keep going until you reach 400%.

Ideally, start with a browser viewport around 1280px wide if your on something bigger then a laptop screen. At 400% zoom, that 1280px is effectively a 320px viewport or a "common" mobile device size.

Now ask yourself three things:

1. **Does the text get bigger, with nothing lost or overlapping?** Text should scale up and wrap. If content is cut off or sits on top of other content, a user at that zoom level can't get to it.
2. **Do you only scroll down, not sideways?** If you have to scroll in two directions to read a line of text, that aint good. 
3. **Does the site still make sense?** You should still be able to tell what's a heading, paragraph and a button.

If the answer to any of these is no, you've potentially found an accessibility barrier.

**Note:** I've combined two guidelines here [1.4.4 Resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) and [1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html). I find zooming to 400% is a quick check and a good indicator that text resizing also works. But if you want to check text resizing as well, open your browser settings and increase the font size to the largest setting. Text should get bigger without breaking the layout.

## 3. Forms

The last check is super critical to get right.

Forms are where people sign up, pay, and get in contact with you. When a form is inaccessible, people can't do the thing they came to do.

WebAIM's 2026 scan found missing form labels on 51% of home pages. Half of the websites are missing form labels!

But there's another problem with forms I see all the time.

Submit the form with empty fields and nothing happens.

The page doesn't move, focus stays on the button, and the errors are somewhere above, if they show at all.

So there are two things to check:

1. **Does the page indicate something went wrong?** Submit the form empty. Can you tell that the form failed, are you directed to the errors?
2. **Are errors connected to their fields?** A message hanging out near a field chilling off to the side is no use if it isn't programmatically associated with that field.

The first is simple watch where focus lands right after you hit submit—unless the the keyboard checks failed then you wont see focus. Does it jump to an error summary at the top or straight to the first invalid field? If it remains on the button... uhoh there might be a problem.

The second your gonna have to use DevTools, inspect a field with an error. Look for `aria-describedby` on the input and check that its value matches the ID of the error message lurking near by. You can also use the [Accessibility pane](https://developer.chrome.com/docs/devtools/accessibility/reference#tab) to check the field's description if reading html is not your thing. An empty description is a bad sign.

And that's it. My three checks.

## What guidelines these checks cover

Between each check we have touched nine WCAG success criteria.

These below criteria are all Level A or AA and if a page fails any of these, you've found a real barrier.

### Keyboard

* [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
* [2.1.2 No Keyboard trap](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)
* [2.4.3 Focus order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
* [2.4.7 Focus visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)

### Zoom and text resize

* [1.4.4 Resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)
* [1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

### Forms

* [3.3.1 Error identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)
* [4.1.3 Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
* [1.3.1 Info and relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships)

Of course, passing **The Lorax Test** doesn't mean a website is accessible. There is so much more to consider, and these checks aren't a substitute for a proper accessibility assessment or user testing.

But that's not what this is about.

It's about making accessibility approachable. Giving people a starting point and showing them that they don't need to be an expert to make a difference.

## Accessibility beyond automation

On 3 December 2026, which was also the [International Day of People with Disability](https://www.idpwd.gov.au/), I finally got to present alongside the Inclusion Lead and the Quality Engineering team.

The Quality Engineering team showed off their automated accessibility testing tool, which uses [axe-core](https://github.com/dequelabs/axe-core) under the hood. I'd worked with the team as a key stakeholder... you could read that as getting in the way and always increasing scope. But its a great tool for teams to use to catch all them easy to fine errors.

My part of the dojo was about **accessibility beyond automation**.

My concern always is that whenever an automated accessibility testing tool is rolled out that people start treating a clean scan as confirmation that their website is accessible.

It isn't. Don't get me wrong automated accessibility testing is incredibly valuable. It's something everyone should absolutely be doing, and getting those checks in is a great step forward.

But automated tools can only detect around [30-40% of accessibility issues](https://alphagov.github.io/accessibility-tool-audit/), that number also depends who you ask and what they are selling.

These tools can't tell you whether a website makes sense when you navigate it using a keyboard. They can't tell you whether content remains usable when you zoom in. And they can't reliably tell you whether someone understands what went wrong when they submit a form.

Automated tools can find missing labels, but they can't tell you whether the label actually makes sense to the person using it. That's where people come in.

And that's where I introduced **The Lorax Test**.

It was a way to supplement the automated scans and give everyone (engineers, designers, product managers and directors) something practical they could do themselves.

You don't need to be an accessibility specialist to start looking for problems. You don't need to know every WCAG success criterion. You just need to spend a few minutes doing some really easy tests.

## Unless someone like you cares...

**The Lorax Test** isn't going to solve web accessibility. It's nothing new, really. These checks are grounded in established methods like the [Easy checks by the W3C](https://www.w3.org/WAI/test-evaluate/preliminary/).

But maybe, just maybe, me associated a quote from a book and movie about tree's will get someone to think a little differently about accessibility.

So the next time your about to hit push on some code or you have been asked to do a review, give what ever it is **The Lorax Test**.

Three checks. A few minutes. No specialist tools required.

Because unless someone like you cares a whole awful lot, nothing is going to get better.

It's not.
