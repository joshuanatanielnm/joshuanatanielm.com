# Joshua Manuputty

Senior Frontend Developer

Surabaya, Indonesia · [joshuanmanuputty@gmail.com](mailto:joshuanmanuputty@gmail.com) · [joshuanatanielm.com](https://joshuanatanielm.com) · [linkedin.com/in/joshuanathanielm](https://www.linkedin.com/in/joshuanathanielm) · [github.com/joshuanatanielnm](https://github.com/joshuanatanielnm)

## Summary

Product engineer with deep frontend expertise. I take products from idea to launch: scoping work with founders and product teams, modelling content and data, integrating APIs, smart contracts, and third-party services, and shipping fast, polished interfaces. Over five years across agencies, startups, and Web3 protocols in the Cosmos and Ethereum ecosystems, including first-engineer and frontend-lead roles, with a track record of owning features end to end, from product strategy and CMS architecture to performance work and analytics. Proficient in AI-assisted development, working with coding agents day to day and structuring repositories so they can deliver reliably.

## Experience

### Frontend Developer at [Cosmos Labs](https://cosmos.network)

Aug 2026 – Present · Part-time, Remote

Cosmos Labs is the core engineering and growth team behind the Cosmos Stack, Cosmos Hub, and ATOM, and a subsidiary of the Interchain Foundation.

- Built the redesigned blog index and article pages in Next.js/TypeScript from Figma, with faceted category/topic filtering, search, sort, shareable URL state, and accessible mobile filter sheets, adding no new dependencies.
- Extended the Sanity schema for the new blog (categories, guest posts, author bios, rich-text blocks), wrote the GROQ queries and cache revalidation, and planned an idempotent migration across every language version and draft.
- Built the IBC → LFDT launch homepage takeover, a full-screen video hero that dissolves into a site-wide campaign bar on a custom requestAnimationFrame timeline, with slow-connection and reduced-motion fallbacks, and cut the mobile clip from 3.3 MB to about 2 MB.
- Let marketing swap the contact form for a themed HubSpot form straight from Sanity, with UTM capture and a no-deploy rollback, and instrumented GA4 events for shares, filters, search, and campaign interactions.

Technologies: Next.js, TypeScript, Sanity

### Senior Frontend Developer at [Napier Finance](https://napier.finance)

Oct 2025 – Dec 2026 · Japan, Remote

Napier is the universal yield infrastructure. With Napier, developers can build their own application-specific yield products and embed those into any use case.

- Led the frontend for Napier's yield-trading app (Next.js, React, TypeScript), shipping the market-page redesign, mobile market and portfolio revamps, light/dark theming, and the limit-order/orderbook UI integrated with new smart-contract releases.
- Cut a 1.5s main-thread freeze on the market page to under 65ms by profiling React Query usage, removing repeated zod parsing from unstable `select` closures, and deferring tab rendering.
- Integrated Uniswap v4 smart contracts on the frontend, fully leveraging Uniswap v4-specific features such as hooks and advanced routing.
- Set up the repository as a knowledge base for AI coding agents that grows over time, capturing project conventions and smart-contract knowledge so new features and contract integrations are implemented faster.

Technologies: Next.js, TypeScript, React Query, Wagmi, Zustand, Tailwind CSS

### Software Engineer, Freelance

Apr 2025 – Oct 2025 · United States, Remote

Helped clients build their apps and created multiple personal products.

- Led product development for Predictex, a blockchain-based sports platform.
- Built the go-to dashboard for 250+ Cosmos chain upgrades from scratch for DoraHacks.
- Developed an AI assistant site using available LLMs.
- Maintain Graz, collection of React hooks containing everything you need to start working with the Cosmos ecosystem.

### Frontend Developer at [EclipseFI](https://eclipsefi.io)

Mar 2024 – Feb 2025 · Singapore, Remote

EclipseFi is a revolutionary hub for interchain token launches, bringing value back into the hands of early communities within the Cosmos ecosystem.

- Spearheaded the complete rewrite of the frontend codebase for the EclipseFi launchpad, achieving a 20% performance improvement and improving maintainability by optimizing and extracting repetitive logic.
- Delivered a pixel-perfect, responsive UI for the launchpad, aligning closely with design specs and enhancing the overall Web3 user experience.
- Implemented smart contract version upgrades on the client side to ensure seamless compatibility with evolving IBC-enabled contracts and blockchain environments.
- Engineered KYC solutions using Synaps and zkMe for secure and compliant user onboarding.

Technologies: Next.js, TypeScript, React Query, Zustand, Jest, Cosmos Kit, Telescope, CosmJS

### Frontend Developer at [Elogram](https://elogram.xyz)

Jul 2023 – Feb 2024 · United States, Remote

As the first engineer, I collaborated with an ex-Silicon Valley founder at an early-stage company to develop an MVP mobile application designed for sharing meaningful stories.

- Refactored the codebase from JavaScript to TypeScript, improving type safety and ensuring component reusability.
- Implemented end-to-end testing using Detox, enhancing application reliability and stability.
- Leveraged React Native Reanimated to deliver advanced animations, elevating the user interface and overall experience.
- Integrated Segment with Mixpanel and Intercom, enabling comprehensive user behavior tracking and actionable insights.

Technologies: React Native, Expo, TypeScript, React Query, Zustand, Reanimated, Segment, Mixpanel, Jest

### Frontend Developer at [Skip](https://skip.money)

Oct 2023 · United States, Remote

Engaged in a short-term contract to contribute to frontend development for the Sync-Chain MVP dashboard, a project within the Cosmos ecosystem.

- Delivered the MVP within two weeks, building 5 core pages with seamless integration into Sync-Chain and Web3 wallet connectivity.
- Designed and implemented the dashboard interface from a low-fidelity design, focusing on usability, performance, and responsive layout.
- Contributed to a fast-paced product cycle, ensuring the MVP aligned with IBC-enabled chain requirements and Web3 expectations.

Technologies: TypeScript, React Query, Zustand, Jest, Cosmos Kit, Telescope, CosmJS

### Frontend Developer at [Strangelove Crypto](https://strange.love)

Oct 2022 – Aug 2023 · United States, Remote

Strangelove is a blockchain development firm, lab, and validator focused on accelerating the growth and security of the Interchain, with deep involvement in the Cosmos and IBC ecosystems.

- Defined a new product strategy and shipped a key feature for Sommelier, an Ethereum-based DeFi application with over $30M TVL, helping improve user engagement and DeFi usability within the Web3 space.
- Built and integrated a Sanity Headless CMS to streamline Sommelier's content management process, enabling non-technical team members to make real-time updates without engineering support.
- Orchestrated a new layout design for Sommelier, enhancing conversion rates.
- Developed the MVP for the Voyager API Portal dashboard and integrated it with Apigee API Management, contributing to developer experience and scalability within Interchain-related infrastructure.

Technologies: Next.js, TypeScript, React Query, Ethers, CosmJS, Wagmi, Chakra UI

### Product Engineer II at [Zero One Group](https://zero-one-group.com)

Apr 2021 – Oct 2022 · Jakarta, Remote

Zero One Group is a leading integrated technology services company, providing personalized solutions to even the most challenging business problems.

- Created a sophisticated data visualization website with responsive design from the ground up for Bloomberg.
- Successfully delivered a range of highly optimized internal dashboards, data visualization sites, and marketing websites.
- Led the frontend team and architected client products.
- Conducted research on Next.js application deployment on AWS Amplify.

Technologies: Next.js, TypeScript, Chakra UI, React Query, Mapbox, Nivo, Fastify

## Projects

### Cosmos Upgrades Dashboard · Software Engineer, Bryanlabs

Apr 2025 – Present

Cosmos Upgrades is the go-to dashboard for 250+ Cosmos chain upgrades, powered by the chain-registry and designed with node operators in mind.

https://upgrade-hub.bryanlabs.net/

### Graz · Maintainer, Open Source

Jan 2024 – Present

Graz is a collection of React hooks containing everything you need to start working with the Cosmos ecosystem.

https://graz.sh/

### Eclipse Launchpad · Frontend Developer, Eclipse FI

Mar 2024 – Feb 2025

Eclipse Launchpad is a revolutionary hub for interchain token launches.

https://www.eclipsefi.io/launchpad

### Sommelier Finance · Frontend Developer, Strangelove

Oct 2022 – Aug 2023

Sommelier is a platform and single place for all strategies across DeFi.

https://app.somm.finance/

### Bloomberg Coal Countdown · Product Engineer, Zero One Group

Apr 2021 – Apr 2022

Bloomberg Global Coal Countdown is the go-to online resource to track the world's progress toward phasing out coal.

https://bloombergcoalcountdown.com/

## Skills

- **Languages:** TypeScript, JavaScript, HTML & CSS, Solidity
- **Frameworks:** React, Next.js, React Native, Vue, Nuxt, Vite
- **Web3:** CosmJS, Ethers, Viem, Wagmi
- **Styling:** Tailwind CSS, Chakra UI
- **Testing:** Jest, Cypress, Detox E2E
- **Content and data:** Headless CMS, GraphQL
- **AI:** AI-assisted development, coding agents, agent-ready repository knowledge bases

## Education

### Information System · Institut Teknologi Adhi Tama

Apr 2018 – Aug 2022 · Surabaya

Cumulative GPA: 3.86 out of 4.0

## Achievements

### Mentor of East Asia Summit Hackathon

Dec 2022 · Jakarta

Invited to serve as a technical mentor for the East Asia Summit Hackathon on Combating Marine Plastic. My role involved facilitating participants experiencing technical difficulties to ensure they could complete their solutions within the allotted time frame.

### Participant of Hackathon APEC App Challenge in Thailand

May 2022 · Bangkok

Invited to represent the Indonesian Economy and Zero One Group at the APEC App Challenge Hackathon in Thailand, tasked with creating solutions for sustainable agri-food businesses.

### 3rd Winner of Google IO Recap Hackathon

Jun 2018 · Surabaya

Participated in the Google IO hackathon at Ciputra University Surabaya, where I collaborated in developing an application utilizing Google's latest technologies.
