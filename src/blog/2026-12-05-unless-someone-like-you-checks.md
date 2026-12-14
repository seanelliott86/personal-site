---
title: Unless someone like you checks
description: Three manual accessibility checks that show you care a whole awful lot
date: 2026-12-05T13:47:00.000+11:00
tags:
  - post
---
Almost a year ago I was asked to organise a coding dojo about accessibility, specifically for the engineers at my job. It was going to be a great opportunity to get more engagement in accessibility. There was just one problem, I just needed to work out what to present.\
At the first dojo I attended and took notes about how it was run, that session was about Test driving development and it gave me some ideas to start planning out my session. 

## But sometimes life happens

The start of this year my dad became really unwell—long story best left for another article, which meant I had to push back on the accessibility dojo. I remember having the call with the engineering lead from the hospital carpark. I stepped out between the numerous visits from multiple doctors helping dad. I needed to get some fresh air, a little sun and have the phone call. 

"Family comes first" I was told and Im very thankful I was given the space at the time to do what I needed.

The dojo though, always lingered in my brain and during that moment in time, while I was away from the hospital, stealing precious moments with my daughter, sitting on the lounge, having a cuddle, watching a movie I got the core idea for my presentation.

## The 2026 WebAIM Million results

Around the same time WebAIM released the results of its scan of the top one million home pages, the results showed:

* 96% of home pages had detectable failures
* 56 million distinct errors across the million pages

These are only the failures that automated tools can find and unfortunately the results are getting worse. 

In 2020, 98% of homepages had detectable errors, last year it was 94%. This years result reversed six years of small improvements.

The easy detectable stuff isn't getting fixed. Why? 

Some attribute it to AI shipping more code then us flesh bags ever could. While yes its good to get more out the door faster, we don't talk about or track how manu more problems are created at the same speed. Garbage in, garbage out so to speak.

From the scan six error types make up 96% of all errors detected, and they've been the same for seven years. 

* Low contrast text
* missing alt text
* missing labels
* empty links
* empty buttons
* missing language

Pick any tool that does automate accessibility scans and they all would catch these six error types. So the problem isn't that we can't find them. Maybe its that nobody is looking or... caring.

Which brings me back to that moment on the lounge, with my daughter...

## Unless someone like you cares a whole awful lot, nothing is going to get better. It's not.

The quote is from The Lorax by Dr. Seuss. It carries so much weight in the context of the movie (and the book obviously). It works so well for accessibility too—actually the quote works for anything but this is an article about accessibility. But how can I use a quote effectively.

It became more of an idea when I saw an email from a business saying "we have launched a new website... and its accessible". Well I see that and I cant help myself, its like a red rag to a bull, I've gotta go check this claim and then rant about it to my wife when its not "see, see, not accessible".

This time though I took note of what I always check and this is how The Lorax Test was born, 3 simple checks anyone can do that shows you care a whole awful lot.

Ive not invented anything new I just gave it a memorable name because that quote wouldn't leave my head.

## No one can be told what the Lorax test is, you have to see it... actually I'll just tell ya.

Three checks, 

1. Keyboard. Can you use the page without a mouse?

2. Zoom and text resize. Does the page still work when you make things bigger?

3. Forms. When a form fails, does it tell you what went wrong, and where?

Each one builds on the last ever so slightly increasing complexity.

## Keyboard

Keyboard accessibility is one of the most important parts and so often the thing that goes tragically wrong. When I check a website the very first thing I do is start tabbing.

Some users only use a keyboard, others might use a switch device due to mobility limitations. Screen reader users primrarly use keyboard.

By making sure a webpage works while using a keyboard only, it’s very likely the webpage will work for almost everyone. It’s important to ensure that every interactive element can be gotten to or activated with a keyboard. 

With one finger pressing tab you can you can tick off 4 things:

1. Can all interactive elements revceive keyboard focus.
2. Does the focus order make sense, left to right, top to bottom.
3. Can you see focus for all interactive elements
4. Make sure there are no keyboard traps

If you cant get to an interactive element, uhoh... neither can that person using a switch device. 

Cant see where focus is while your tabbing... oh shiiiit that makes things way harder.

## Zoom and text resize

Now Im old enough to have designed and built websites for 800×600 screen sizes and with fixed font sizes. Back in the dark days when Internet explorer ruled the world there was no concept of responsive websites. Websites now must respond to users preferences. This could be screen size, font size or any other preferences. With media and container queries, and lots of different units like rem and cqi and cqw it would be a crime not to be responsive.

When a webpage isn’t adaptable, users are blocked from accessing the content in a way that works for them.

My dad is a prime example, his font size setting on his phone are set to extra large. Even with my good eye sight I feel like I should hold the phone at arms length away from me for it to be usable. But this size is perfect for him.

I turn two WCAG criteria into one check by zooming in to 400%.

To do this we need to increased from the keyboard one, this one requires two fingers...

If you're on macOS, you need the command key. On Windows, the control key. Then press plus to zoom in, minus to zoom out and zero to reset. 

When I test Im usually on my laptop but so the screen isnt to wide but ideally your screen size should be around 1280x1024 meaning when we zoom in to 400% the browser behaves like a 320 pixel wide phone—math is amazing.

When you hit 400% as yourself these three things:

1. Does the text get bigger, with nothing lost or overlapping? \
   Text should scale up and wrap. If content is cut off or sits on top of other content, a user at that zoom level can't get to it.
2. Do you only scroll down, not sideways? \
   If you have to scroll in two directions to read a line, that's a fail. 
3. Does the site still make sense? \
   You should still be able to tell what's a heading, what's a paragraph and what's a button.

\---

It would take longer for the full dojo to form. I was struggling with deciding on what to do. Just run a dojo on making sure you have a linter installed? How HTML is the most important thing to know? Or just talk about the first rule of ARIA? It was like accessibility paralysis.

But all I needed was another team to also be ready. The quality engineering team had been tasked with standardising tooling, part of that was for accessibility. Id been trying to do this myself but my primary role of working on a design system team didnt afford me a great deal of time. Id rolled something into the design system checks but it was to bespoke. Not right for scaling in the order cause where I was dealing with components in isolation, it needed to do pages, flows and journeys.

I "worked" with the team as they moved much faster, we talked about existing tooling to leverage, what good looks like, what should we see when a scan is run, whats important for teams but whats also important for leaders to know.

The dojo was going to serve as a way to get buy in from teams to use their tool

## Forms

The last check is forms, and it's one of the places I see things go wrong the most.

WebAIM's 2026 scan of the top million home pages found missing form labels on 51% of them. That's over half of all home pages.

Forms are where people sign up, pay, book and contact you, so when they fail, people can't do the thing they came to do.

And the one problem I see every time I test a form is this: submit it empty, and nothing tells you what happened. 

The page doesn't move, focus stays on the button, and the errors are somewhere above, out of sight. If you can see the screen, you might spot the text. If you're using a keyboard or a screen reader, you probably know anything went wrong.

So the two checks I do are simple

1. Does focus move to the errors after a failed submit? \
   If focus stays on the button, a keyboard user has no idea anything happened. 
2. Is each error tied to its field? \
   A message hanging out near each field that says "Invalid" is no use if its not attached to that field in error. 

To check the first, submit the form empty and see if focus moves. If you can't see where it went, type `document.activeElement` in the console. It shows the element that has focus. If it's still on the submit button, focus didn't move.

The last check is the most complex, brace yourself cause we are going into devtools and inspecting HTML. Right click one of the fields and choose Inspect. Look for `aria-describedby` on the input. The `aria-describedby` value will be an id, so check it matches the error message. If you'd rather not read markup, open the Accessibility pane in DevTools. The field's Description should show the error text. 





\--

On the 3rd of December 2026 which was also International Day of People with Disability I presented with the Inclusion Lead and quality engineering team about accessibility.

The quality engineering team was showing off their automated testing tool, which used axe under the hood. I had worked with the team deciding on features to consider and what we expect. The dojo was going allow them to show it off and fingers crossed teams integrate the tool into their products there on the day.

My part was about Accessibility beyond automation. My concern when any sort of automated accessibiling testing tool is rolled out
