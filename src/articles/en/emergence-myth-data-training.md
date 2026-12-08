---
title: Behind AI's Emergence Myth Lies Inadequately Disclosed Data Training
subtitle: From Yu Deng's Challenge to the Imbalance of Rights Between AI Giants and Knowledge Producers, and the Property Rights of Mental Workers
author: Huizhi
lang: en
slug: emergence-myth-data-training
date: 2026-12-08
---

# Behind AI's Emergence Myth Lies Inadequately Disclosed Data Training

## From Yu Deng's Challenge to the Imbalance of Rights Between AI Giants and Knowledge Producers, and the Property Rights of Mental Workers

> If it were a human researcher who drew on someone else's ideas — especially when an entire proof follows someone else's line of reasoning — there is a responsibility to acknowledge that it builds on, or depends entirely on, another person's thinking; even if you use only some of someone else's ideas, you must say so. Likewise, in the papers published by this AI company, in many cases I have not seen such acknowledgment; some proofs even directly carry over an existing human line of reasoning without any corresponding disclosure. Commercial companies sell products; we mathematicians can be users. We pay for your product and feed our ideas into it; you use the ideas we input to train your next-generation products, and then use those next-generation products to solve open problems in mathematics, reaping all the credit. As users, what did we get? We got nothing. Since we got nothing, why should we pay you so much money?

—— Professor Yu Deng, in an online keynote address at a forum co-hosted by The Intellectual and Mr. Science

![Poster for Yu Deng's talk at The Intellectual](/assets/essays/a1/image1.png)

*Poster for Yu Deng's talk at The Intellectual.*

To this day, the large AI companies represented by OpenAI and Anthropic remain **fiercely tight-lipped** about technical matters such as chain-of-thought, training datasets, and model architecture. In their public statements we hear a lovely fairy tale: “Thanks to scaling laws, GPT6-astra has emerged with capabilities it never directly learned. The moment of artificial general intelligence (AGI) has arrived.”

But the real story has another version, and that version is closer to a **legal gray zone**. Inside GPT's mixture-of-experts architecture **(MoE)**, a request is routed to one or more of hundreds of expert models, which serve tasks in different domains and are also used internally in the training process. During training, AI's capabilities are split into many different expert tasks, and each expert task is trained on a large volume of domain-specific corpus from a different module.

The only problem is that the training corpus for these expert tasks cannot be obtained in the public space of the internet. **So where does the data for these expert tasks come from?** Model pre-training on the internet has already hit the data wall; public-domain data has been exhausted, and it is nearly impossible to find new data sources that can effectively lift model capabilities. And synthetic data cannot substitute for public human text; it can only serve as a supplement in limited proportion.

The only possible explanation is that the AI giants represented by OpenAI have been training on large amounts of conversation data from human experts. **Many professionals bought OpenAI's top-tier subscription plans to help with their work, yet the AI assistant they trust keeps siphoning off data that may be protected by intellectual property rights.** The data of these expert users is precisely the scarce corpus treasure that AI lacks, but it was “illegally mined” without any reasonable reward to its creators. Once collected by OpenAI, the data is packaged and sent to outsourced data-annotation companies, and after processing it is used for OpenAI's internal model improvement and training. **The top experts in a given field are, like most people, middle-income workers, and their original purpose in using AI tools was to keep pace with the times and improve their efficiency and quality of work; little did they imagine that the skills they live by, their industry-confidential data, and even their livelihoods would be continuously “distilled” by OpenAI.** They had already paid for the service, so their privacy and core technology should have been protected. But as the case of mathematicians' ideas being borrowed by AI companies — the one Yu Deng raised — demonstrates, AI companies have not fulfilled their duty to protect information: “More than one mathematician has said that ideas and lines of reasoning they once fed to an AI model may show up in that AI company's latest release a few weeks later, essentially the same approach, essentially the same proof. You use the ideas we input to train your next-generation products, and then use those next-generation products to solve open problems in mathematics, reaping all the credit. As users, we got nothing.”

This is not a worry; it is a fact that happens every day. The button is hidden in the settings: Improve the model for everyone, which has always been switched on by default without adequately informing users. And even if it is turned off, we have no way of knowing whether OpenAI has really refrained from training on our data. **After all, in this phase of rapid development, the regulatory systems around AI giants are still immature, but the price is that ordinary consumers and small and medium-sized companies must endure a legal vacuum for who knows how much longer.** Yet although tech giants are hard to oversee, we can glimpse something through the outsourced companies OpenAI uses for data annotation. From a 2023 article in TIME, we can learn that OpenAI paid Kenyan workers less than $2 an hour to label sensitive and discriminatory content. The conversation material they labeled came from real user interactions.

![The “do not use for training” toggle added during GPT-4 after it became embroiled in a privacy-violation controversy](/assets/essays/a1/image2.png)

*The “do not use for training” toggle added during GPT-4 after it became embroiled in a privacy-violation controversy.*

**OpenAI's practice of consenting by default to the use of user data for training already skirts the edge of the law,** even if you can opt out.

- First, in China, Article 17 of the Personal Information Protection Law of the People's Republic of China provides that “personal information processors shall, before processing personal information, truthfully, accurately, and completely inform individuals in a prominent manner and in clear, easy-to-understand language of the following matters.” Even though GPT in theory does not operate in China, it should still comply with this law with respect to Chinese users and the content they obtain on the Chinese internet.

- In the United States, it is likewise not very compliant. California's privacy protection law, for instance, requires that users be notified periodically about matters concerning the collection of personal information, and OpenAI has clearly not fulfilled its duty of adequate notice. There was a case in which Vizio's smart TVs enabled viewing-data tracking by default and collected user habits for commercial purposes. The FTC alleged that it collected data without users' consent; Vizio ultimately settled by paying $2.2 million and agreeing to obtain users' explicit consent before collecting data in the future.

- In the European Union, Article 13 of the General Data Protection Regulation provides for “information to be provided where personal data are collected.” The AI Act further requires that providers publish, following the template provided by the EU AI Office, a sufficiently detailed summary of the content used for training.

- Beyond that, a great deal of service involves conversation data from minors, and the laws of many countries require that such data be collected only with the separate consent of a guardian, yet AI services currently have a gap in compliance on this front. From all this it appears that OpenAI's approach to using user data for training and improving models does not conform to the rules of most countries.

Having used non-compliant means to distill the livelihood skills of a great many mental-worker subscribers, and then playing the part of Prometheus stealing fire, do the AI giants really believe they can fool their users? **The AI giants work hard to promote the narrative of AI versus human scholars, of new technology versus the old academy, in order to distract attention and channel discontent, so that no one notices the enormous compliance loopholes — shifting the actual problems of industry protection and intellectual-property protection, and the enormous problem of personal-information infringement, into metaphysical reflection on AGI, on human omnipotence or deficiency, on machine defects, on the relationship between humans and tools, cloaking the real non-compliance in these vague concepts tinged with extreme pessimism or abnormal optimism.**

**Even for publicly available internet content, do the AI giants represented by OpenAI and Anthropic have the right to use it for training and to sell large models as products?** “Publicly accessible” is not legally equivalent to “free to use for any purpose.” **If the training data includes copyrighted works, it may only be used for “fair use”; and if the publicly accessible resource is itself pirated or unauthorized, then any use of it is unlawful.** The source code of most web pages can be obtained, but that does not mean every web page consents to being used as training data for large models. About 96.9% of open-source AI datasets and 96.4% of models lack the license text required by their licenses, and many models are trained on data whose license status is unclear or more restrictive than the license the model itself declares. Many books can be downloaded as PDFs online, but most are for reading and study only, or are outright pirated. In the 2026 Bartz v. Anthropic case, **more than 480,000 books** obtained and retained from pirated sources ultimately cost Anthropic $1.5 billion in settlement. Even if many copyrighted books fall within the scope of “fair use,” that does not mean training on them is exempt from liability, because projects such as RECAP prove that with carefully constructed prompts, a model can reproduce specific passages from its training corpus verbatim or near-verbatim. **And that constitutes direct copying of copyrighted text, not the “highly transformative” use that “fair use” requires.** Beyond that, the many AI-produced books, though low in quality and hard to profit from, crowd out — simply by their existence, for instance by occupying the recommendation slots of major book-selling and e-book sites — the market of **the many full-time writers whose incomes are already low**. And the AI used for this writing was trained by AI companies on the works of those very full-time writers. Thirteen authors filed a class-action lawsuit against OpenAI for using their works as training corpus without permission. And in the face of individual writers' grievances, **OpenAI, which repeatedly advertises itself as safe, controllable, and empowering for humanity,** **its internal documents show contempt for the community of authors, deeming it acceptable to auto-complete works and cause unemployment and economic upheaval,** and tried to **hide evidence of scraping pirated corpus resources.**

![Thirteen authors sue OpenAI; to date there is no clear ruling](/assets/essays/a1/image3.png)

*Thirteen authors sue OpenAI; to date there is no clear ruling. Image from the Authors Guild.*

This essay argues that until the most basic intellectual-property protection problems are resolved, no form of AI safety can be guaranteed, and dependable AI tools are premature. **Good tools help workers; bad tools steal from them.** Faced with grand questions like “AI replacing jobs, AGI, emergence, RSI, whether AI is conscious,” I can only say: stop! Before opening the grand discussion, are you aware that the most basic problems of AI safety have not been solved? **If the data of so many human experts had not been stolen, AI would never suddenly, miraculously “emerge” with powerful skills in so many domains.** First solve the problem of **user data being used for training without adequate disclosure**, and then see: **how much intelligence will the current models have left? After the illegally stolen corpus and data are removed, will AI still suddenly create myths? This is not the singularity of AGI; it looks more like the singularity of AI giants stealing data for the sake of a technological myth. Why, before this, did the “distillation” of vast amounts of professional corpus and even ordinary mental workers' technical moats fail to trigger truly large-scale discontent and controversy? Because before the advent of MCP, Skills, and Harness, AI could not directly handle certain operations that require users to interact with a computer. AI companies therefore could not obtain the relevant data to imitate or even optimize AI-related capabilities.** And if AI companies have from beginning to end despised the law, the law of shared market prosperity, long-term sustainable development, ordinary workers' livelihoods, and individual privacy, then AGI cannot promise a bright future either.

---

**Without permission, this article may not be reproduced in any form or used to improve AI services; infringement will be prosecuted. No AI-generated text was used in this article.**

**References:**

Yu Deng, “Fields Medalist Yu Deng: Mathematical Research in the AI Era — Humans Are Always the Subject” (《菲尔兹奖得主邓煜：AI时代的数学研究，人永远是主体》), The Intellectual (《知识分子》), October 2026. https://www.zhishifenzi.com/news/multiple/10737.html

“AI Companies Destroy Books to Obtain ‘Clean Data,’ Sparking Controversy” (《为获“干净数据”，AI公司毁书引争议》), Xinhua Net / Science and Technology Daily (新华网/科技日报), August 26, 2026. https://www.news.cn/tech/20260826/c341736e43e74c0b82874dc3186f0633/c.html

“Analysis of the Bartz v. Anthropic Settlement and Its Impact on the Future AI Industry” (《Bartz v. Anthropic案和解方案与对未来AI产业影响分析》), North America Intellectual Property News (北美智权报), November 2025. https://naipnews.naipo.com

“Provisions on Notification Obligations under the California Consumer Privacy Act (CCPA),” regulatory documents of the California Privacy Protection Agency (CPPA) (加州隐私保护局法规文件). (Document type; no URL provided.)

Court brief in Alter v. OpenAI, U.S. District Court for the Southern District of New York (美国纽约南区联邦地区法院), September 2026. https://authorsguild.org/news/ag-v-openai-top-execs-knew-mass-book-piracy-was-illegal/

Materials on the class-action suit by the Authors Guild et al. against OpenAI (美国作家协会等诉OpenAI集体诉讼相关资料), Authors Guild (美国作家协会), since 2023. https://authorsguild.org/news/ag-and-authors-file-class-action-suit-against-openai/

Billy Perrigo, “Exclusive: The $2 Per Hour Workers Who Made ChatGPT Safer,” TIME, January 18, 2023. https://time.com/6247678/openai-chatgpt-kenya-workers/

“GPT-4 Architecture Details: Mixture of Experts (MoE) and Training Data” (《GPT-4 架构细节：混合专家（MoE）与训练数据》), compiled from public technical disclosures, July 2023. https://www.linkedin.com/posts/itamar-g1_details-about-openais-gpt-4-have-been-published-activity-7085589908110635008-986t

Personal Information Protection Law of the People's Republic of China (《中华人民共和国个人信息保护法》), National People's Congress website (中国人大网), August 20, 2021. https://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm

Article 13 of the General Data Protection Regulation (GDPR), “Information to be provided where personal data are collected” (《通用数据保护条例》第13条“收集个人数据时提供的信息”), European Union. https://gdpr-info.eu/art-13-gdpr/

Materials on Bartz v. Anthropic, Princeton University Press news page (普林斯顿大学出版社新闻页). https://press.princeton.edu/news/bartz-v-anthropic
