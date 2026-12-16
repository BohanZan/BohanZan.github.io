---
title: Tenfold Boom and Tenfold Dilution: The “Big Bang” of the Open-Source Ecosystem in the AI Era and Its “Hollowing Out”
seo_title: Tenfold Boom and Dilution of Open Source | Insights from Huizhi
author: Huizhi
lang: en
slug: open-source-tenfold-boom-dilution
date: 2026-12-06
updated: 2026-12-16
---

# Tenfold Boom and Tenfold Dilution: The “Big Bang” of the Open-Source Ecosystem in the AI Era and Its “Hollowing Out”

## Introduction

Twenty-seven years ago, *The Cathedral and the Bazaar* established the core idea of open-source philosophy with a plain metaphor, and the creation myth of the open-source movement began there. In Eric S. Raymond's metaphor, any centralized organization is a cathedral — unified, imposing, single-minded. Decentralized collaboration, by contrast, is like a bazaar, made up of chaotic alleys and stalls. Astonishingly, this noisy crowd of stallholders, working purely out of interest, gave birth to more great projects than the grand, orderly commercial companies did. A belief began to take root in developers' minds: only by removing the cathedral's hierarchy and power relations and exposing code to sunlight can true productivity be released — freely and efficiently.

With the arrival of the AI coding era, this celebration of decentralized development naturally reached a peak. In October 2026, Eric S. Raymond posted a series of long threads on social media declaring the end of the closed-source moat:

> "The end of software secrecy is almost upon us. The death of closed source, and the final triumph of open source."

Linus Torvalds, who once had reservations about AI coding, also turned to pragmatic championing, bluntly pushing back against anti-AI dogmatism on the kernel mailing list:

> "Linux is not one of those anti-AI projects, and if somebody has issues with that they can do the open-source thing and fork it. Or just walk away."

David Heinemeier Hansson (DHH), the creator of Ruby on Rails with a million followers, also went all-in on agentic coding at the end of 2025 after two decades of writing code by hand. He believes AI is launching a “Reformation” in software, one that will only make life better for open-source developers:

> "We had this class of clerics and priests called programmers. Suddenly they're being disintermediated here. ...... This is the absolute best time to ever have been an open source software maintainer."

The creator of Redis, Salvatore Sanfilippo, likewise optimistically predicts that AI will return open source to the golden age of software as art:

> "Se l’AI fa il lavoro per noi, possiamo avere come lavoro di scrivere il software più bello che si sia mai visto. Così l’open source può avere una nuova declinazione artistica." ——If AI takes the heavy coding work off our hands, then our calling can be to write the most elegant software humanity has ever seen. Open source would thereby gain an entirely new “artistic” evolution.

Yet the senior open-source developers standing at the summit already enjoy stable reputations, positive ego-boost feedback, a say in their projects, and networks of interest; their optimistic narratives tend, deliberately or not, to overlook the real changes at the base of the ecosystem, and thus to turn a blind eye to the disaster that may be coming. Today's internet is no longer the chaotic, free bazaar of twenty-odd years ago, and AI's entry has violently altered open source's positive incentive mechanisms and modes of interaction. For many ordinary developers caught up in it, the experience is often entirely different: the old open-source philosophy not only looks impractical and self-contradictory, but seems like the wishful thinking of tech leaders. The free bazaar of old has not ushered in an age of equality for all; instead it is splitting into a silent wasteland and the clamor of a few. Above every developer's head now hangs a new cathedral built by the computing giants.

With this thesis in mind, this essay draws on openly available empirical data from GitHub from 2018 to 2026 in an attempt to answer a core question: when the words “open source” can no longer be understood in their literal sense alone, where exactly is the open-source ecosystem of the AI era heading? Along this main thread, the discussion continues with four specific questions:

- The authenticity of the boom: Does AI bring genuine prosperity to the open-source ecosystem, or merely manufacture a swelling of numbers?
- Changes in the paradigm of open-source collaboration: Which aspects of how repositories work and are maintained have been shaken, and which remain solid?
- Higher or lower barriers to entry: Is this really the best time for ordinary and junior developers to enter the open-source world?
- The failure of the philosophy: Has the classic logic of *The Cathedral and the Bazaar* stopped working? Is the open-source spirit degenerating into a dogmatic application of old rules to a changed world?

## Tool-driven tenfold project boom and an attention wasteland

At the macro level, the number of new GitHub projects is driven almost entirely by the exponentially growing capability of frontier models. As the figure shows, the higher a model's Epoch Capability Index (ECI), the more developers' enthusiasm for publishing new projects on GitHub climbs in log-linear fashion.

![The relationship between the Epoch Capability Index and the number of new GitHub projects](/assets/essays/a2/en/plot_2_3_en.png)

Looking back, monthly new projects on GitHub once grew to around one million. In mid-2025, AI coding tools crossed the threshold of practicality for the first time; in early 2026, frontier models approached a perfect score on the SWE-bench coding benchmark; and after the release of GPT-6 Astra, the average number of new projects per month on GitHub soared to nearly ten million, almost ten times the 2018 figure.

![Historical changes in the number of new GitHub projects per month](/assets/essays/a2/en/plot_2_1_en.png)

But is there water in this tenfold boom? The core driver of creating and long maintaining an open-source project is often not money but what Raymond called “ego gratification” (egoboo) — which requires the attention of other developers, stars, and project collaboration as positive feedback. Although the number of projects has swelled enormously, if we narrow the statistics to projects with at least one star, we find a far flatter growth curve (and many of those single stars are contributed by the authors themselves).

![Growth curve of the number of projects with at least one star](/assets/essays/a2/en/plot_5_en.png)

There is no question that community developers and software users have limited attention and energy, and that the market's total demand for open-source software is also limited. These facts lie in the blind spot of traditional open-source philosophy. Beneath the swelling of projects lies an attention wasteland. The open-source spirit has praised the bazaar's bustle and decentralization, but it never answered whether the bazaar can stay healthy once its goods are severely oversupplied and nobody is buying. The stars of the open-source community obviously feel no star anxiety when they preach, because projects they dash off casually attract no shortage of visitors, a casual remark of theirs can become an industry catchphrase, and articles they write get signed by bestselling-book publishers for large sums; the convenience of AI tools brings them almost nothing but positive feedback. But for newly arrived junior developers, new projects are drowning in an ocean generated by AI and can barely obtain even the minimum of attention and collaborative feedback. Open source is gradually turning from an enjoyment driven by creativity, fulfillment, and ego gratification into a closed circle you can squeeze into only by first working for free for a stretch. In other words, AI tools have indeed enormously increased the number of projects, but they have not brought developers closer together, nor created more opportunities for developers to appreciate one another's projects; therefore this exaggerated boom in project volume cannot reflect genuine prosperity of the open-source ecosystem.

## PR (pull request) inflation and mounting maintenance difficulty

There is no question that while a flood of AI projects dilutes the ecosystem's attention, maintainers of leading open-source projects with active merges must also contend with the maintenance pressure of the AI era. First, everyone will agree that AI, when misused, automatically produces code that is hard to maintain over the long term, and that — because of fractured stylistic consistency, developers' poor engineering habits in guiding agents, and agent context rot — many AI-generated modules lack healthy iteration after delivery. The statistics in Sawada et al., 2026 demonstrate this: AI commits tend to pile on new features (feat) while receiving fewer subsequent visits, whereas human code shows healthier follow-up behavior (fix and docs) and bug fixes.

![Sawada et al. (2026): comparison of subsequent commit behavior for AI- vs. human-created files](/assets/essays/a2/shared/image4.png "Sawada et al. (2026): comparison of subsequent commit behavior for AI- vs. human-created files")

![Sawada et al. (2026): commit-category statistics table](/assets/essays/a2/shared/image5.png "Sawada et al. (2026): commit-category statistics table")


*Source: Sawada, Shota, et al. "To What Extent Does Agent-generated Code Require Maintenance? An Empirical Study." arXiv preprint arXiv:2605.06464 (2026).*

The surge in pull requests is testing the open-source community's review capacity. The Copilot era brought the first wave of low-quality PRs; after a brief absorption period, the spread of the GPT-4o model and coding agents sent total monthly PR volume growing exponentially once again. It is against this backdrop that Linus had to draw a red line, lashing out at know-nothings who misuse AI to produce drive-by patches that exist only for visibility; contributors who just want the experience of a single commit record without intending to genuinely understand the code or invest in the community are dumping vast amounts of AI Slop into public repositories. Fortunately, the automated AI code review and merge mechanisms that emerged in 2026 have shouldered part of the pressure (though this still does not solve the hard problem of code quality control); otherwise human maintainers would either exhaust themselves in review fatigue or simply watch their projects sink into the AI Slop swamp. Automation without quality control, left unchecked, does not qualify as genuine industrial progress.

![Changes in total monthly PR volume on GitHub](/assets/essays/a2/en/plot_8_en.png)

*Interestingly, projects differ markedly in their resilience to the shock.* Long-established open-source projects with a long history and stable maintainers have kept, in the AI era, code growth rates and commit rhythms almost identical to those of the pre-AI era. This shows that open-source projects with good project-management experience can still maintain quality in the AI era without drifting with the tide of project inflation. Some new projects that rose to prominence on the AI wave, however, lack restrained project management. Even granting that new projects naturally need to expand quickly in their early days, projects like openClaw and openCode still show runaway growth, their codebases almost entirely unable to maintain a normal size, mired deep in AI slop. They went through a rapid swelling of code volume, and that swelling largely brings no gain in software usability.

![Comparison of code-volume growth between established projects and new AI-era projects](/assets/essays/a2/en/plot_1_2_en.png)

Finally, to test DHH's claim that “AI has shattered the programmer priesthood and achieved open-source equality,” we tallied the geographic distribution of leading open-source maintainers on GitHub with more than 10,000 followers. North America and Europe, with their first-mover advantage, are still far ahead (this is almost identical to the pre-AI distribution, so the pre-AI chart is not shown), and the few years since AI tools arrived have opened almost no additional upward channels for developers in other countries — instead, they have forced everyone to pay an “AI tithe.” It is therefore hard to conclude, as DHH does, that AI tools have thoroughly broken that (clerical and priestly) intermediary layer. The “equalizing effect” seems to be shared only within the tech circles of Europe and the United States, so that for developers eager to enter the world's top open-source pantheon, being embedded in a North American or European ecosystem network remains an invisible threshold. Even if you wield the same tools as they do, a gulf remains; cultural capital does not suddenly vanish because AI has arrived. And under the real geopolitical order, “wielding the same tools” may itself be a luxury: in countries and regions such as China and Russia, access to top coding models is still blockaded by the United States, and in many places most developers are deeply troubled by their inability to afford top models.

![Geographic distribution of leading GitHub open-source maintainers](/assets/essays/a2/en/plot_7_en.png)

## Conclusion: Open Source Is Not the Final Answer

Returning to the four questions posed at the outset, the empirical data may offer partial answers:

- On ways of working: AI has not destroyed the sediment of mature open-source projects; core open-source infrastructure still runs steadily on stable developer composition and PR review systems. What has been pushed up is total project generation and PR review cost. In this era we can simultaneously witness the miracle of a hollowing-out big bang of tens of millions of one-off repositories, and the community's shift from trust to defense and to the automated AI code review it has been forced to adopt.
- On the “best of times”: For maintainers already in the spotlight, AI does offer the possibility of becoming a super-individual, a super-developer. But for junior developers hoping to build reputation through open source, this is not the best of times but a savage bazaar where tools are no longer so valuable, attention is extremely scarce, and barriers still exist.
- On the philosophy of *The Cathedral and the Bazaar*: The bazaar has not been betrayed, but the bazaar today is already a different place.

So Eric S. Raymond believes closed source is dead — but will open source really have the last laugh? Perhaps we need to peel away a layer of open-source ideological filter. The reason developers of old turned to open-source software and maintained it was, in many cases, not hatred of closed-source hegemony or passionate love for open-source code, but pragmatic calculation: they could not afford the high licensing fees of commercial software, they worried about information-leak risks in closed-source software, and they did not have the energy to develop their own projects from scratch. Many open-source evangelists habitually romanticize this pragmatic engineering trade-off as the public's reverence for the open-source spirit.

And frankly, apart from a handful of carefully maintained wheel-level (foundational infrastructure) repositories, is most open-source software really easier to use than closed-source software? No — bloated codebases, frequent changes, and headache-inducing dependency conflicts are the norm in the open-source world. Anyone who has used open-source software has probably had this experience: after eight days of tinkering the program finally compiles and runs, and then, ten days or half a month later, some update renders it unusable, or it crashes for no discernible reason.

In the past, users put up with open source's coarse texture to save money or for security, and even romanticized the process of tinkering with unreliable software as an expression of the geek spirit. But now, when users need not endure the high price of closed source and have handy coding agents at their disposal, they are hardly likely to keep tolerating the fragility and installation pain of most open-source projects. To avoid the hassle of configuration, compatibility, and maintenance, many developers may simply open Codex and build themselves a handy little tool. In this new landscape, tokens are replacing software licensing fees — or the drudgery of configuring open-source tools — as the new “ground rent” every coder must pay. More attention and resources flow to closed-source or oligopolistic model companies, while application-layer open-source projects painstakingly written and maintained by earlier generations (and which are also the training material for most models) face the crisis of being abandoned. In this sense, when code itself becomes cheap, the future of traditional application-layer open-source software may not be any more vital than that of the closed-source software it has pronounced dead.

But seeing through the illusion does not mean open source has nowhere left to go. Just as *The Cathedral and the Bazaar* in its day not only pronounced closed development inefficient but also raised the new banner of “open collaboration,” so too in the AI era must open source undertake a thorough re-establishment of value if it is to escape the trap of “tenfold boom, tenfold dilution.” In the author's view, first, what endures through the fog are those wheel-level open-source projects on which the world depends to run; they require not only exceptionally strong code quality but also the habits and trust of countless developers across the industry. Second, the open-source community should gradually improve protection for authors' intellectual output and work to break the oligopolization of top-tier models. If we speak only of open-sourcing code while allowing training corpus to be used free of charge as training data and allowing foundational models and compute to be monopolized by a few closed-source oligarchs, open-source developers will ultimately be reduced to free labor — even suppliers — for the cloud cathedral, which is hardly likely to incentivize original work over the long run. The concept of open source should extend to hardware, model weights, corpus, and even the training process. At the same time, some developers do not want their ideas harvested by AI, and a great many projects (~90%) are still used for training without permission; the open-source community should be permitted to use NO-AI licenses, with relevant organizations overseeing that AI companies' training data does not reach where it is not allowed.