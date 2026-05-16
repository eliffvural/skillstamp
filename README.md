# SkillStamp

## Project Name

- SkillStamp

## Who Are You?

- name: Suna
- Builder focused on Stellar and Soroban smart contract development
- Interested in Web3 education, credentials, and useful blockchain records
- Learning Rust smart contracts through complete product flows
- Building with React, TypeScript, Node.js, and Express
- Exploring how wallets can hold simple proof of skills and achievements
- Goal: create practical starter projects that help new builders move faster

## Project Details

SkillStamp is a Stellar Soroban dApp for issuing simple on-chain skill certificates. An issuer wallet initializes the contract and can issue unique skill stamps to learner wallets. Each wallet can show how many stamps it owns and whether it owns a specific skill stamp. The frontend connects to Freighter, displays wallet and account data, and lets the issuer create new skill stamps. The backend uses Node.js and Express to fetch Stellar Horizon Testnet account details.

Testnet contract ID:

```text
CC7PC6VZMISSNSJVD7TEQ6IZQ4G5RNVOEYMAXUAF4KENVVGQGVCYA2QZ
```

Issuer wallet:

```text
GDZ3G4V5YVB2766LUXAXBUVOMWSXP552FWTKSIOA7DVIH2YST3NDPG6G
```

## Vision

SkillStamp aims to make learning achievements easy to prove and easy to share. Many people complete workshops, tutorials, and hackathon tasks, but their progress is often lost in private forms or screenshots. SkillStamp turns those achievements into simple wallet-based records. A learner can collect stamps over time and show real participation across communities. This can help educators, hackathon organizers, and builder groups recognize progress without complex certificate systems. The long-term vision is to create a lightweight skill reputation layer for the Stellar ecosystem.

## ChatGPT Prompt 1

Write me a project description, in less than 150 simple, straightforward words, for the following blockchain project details to be implemented on Stellar Blockchain. Describe a complete project:

SkillStamp is a Stellar Soroban project for issuing on-chain skill certificates. A trusted issuer wallet can give unique skill stamps to learner wallets after they complete a workshop, task, or hackathon challenge. The smart contract stores whether a wallet owns a specific skill stamp, how many stamps each wallet has, and the total number of stamps issued. The frontend is built with React, TypeScript, and Vite. Users connect Freighter, view their account information, check their stamp count, and see whether they own selected skills. The backend uses Node.js and Express to read account data from Stellar Horizon Testnet.

## ChatGPT Prompt 2

Now, also write a vision statement, in 100 simple, straightforward words, for this project. Talk about how this project can create a big impact. Here are my notes:

SkillStamp can create impact by making learning and contribution records portable. Instead of certificates staying in emails, forms, or private platforms, learners can receive simple blockchain-based skill stamps in their wallets. This helps communities reward progress, verify participation, and encourage people to keep building. It can support hackathons, bootcamps, meetups, and online education programs. Because it uses Stellar and Soroban, the experience can be fast, low-cost, and beginner friendly. SkillStamp can become a small but useful reputation layer for people entering Web3.

## ChatGPT Prompt 3

Now, write me a software development plan for this project. Please mainly focus on the smart contract functions, variables, features to be developed. Then, mention the front-end development as well. It should have less than 6 steps in total. Final step can be deployment.

1. Create the Soroban smart contract with storage keys for the issuer admin, each user skill stamp, each user stamp count, and total issued stamps.
2. Add `initialize(admin)` to set the issuer wallet once and require admin authorization.
3. Add `issue_stamp(to, skill)` to let the admin issue one unique stamp per skill and wallet.
4. Add read functions: `has_stamp(user, skill)`, `get_stamp_count(user)`, `get_total_stamps()`, and `get_admin()`.
5. Build the React frontend with Freighter wallet connection, account details, stamp count, skill lookup, and issuer-only stamp creation form. Add an Express backend for Horizon account data.
6. Test, build, generate TypeScript bindings, deploy the contract to Stellar Testnet, initialize the issuer, and connect the deployed contract ID to the frontend.

## ChatGPT Prompt 4

Now, write a personal story summary in less than 100 words. Here are my notes:

I built SkillStamp to understand how blockchain can represent learning progress. I wanted to go beyond a simple counter contract and create something that feels useful for workshops and hackathons. This project helped me connect Rust smart contracts, Freighter wallet signatures, Horizon account data, and a React frontend. It also showed me how an issuer-based contract can create trusted records for other wallets. SkillStamp is a small project, but it helped me learn how to design a complete Stellar dApp from zero.

## ChatGPT Prompt 5

Can you also write a draft GitHub README on how to install the project?

## Installation

### Requirements

- Rust
- Stellar CLI
- Node.js 22+
- npm
- Freighter browser extension

### Clone the Repository

```bash
git clone https://github.com/eliffvural/skillstamp.git
cd skillstamp
```

### Install Soroban Target

```bash
rustup target add wasm32v1-none
stellar network use testnet
```

### Test and Build Smart Contracts

```bash
cargo test
stellar contract build
```

### Run the Backend

```bash
cd backend
npm install
npm start
```

Backend runs on:

```text
http://localhost:3002
```

Available endpoints:

```text
GET /api/health
GET /api/account/:address
```

### Run the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:4322
```

### Use the App

1. Install Freighter.
2. Switch Freighter to Testnet.
3. Open the frontend.
4. Connect your wallet.
5. Check your stamp count or search for a skill stamp.
6. If your connected wallet is the issuer, issue a new stamp to a learner wallet.

## Smart Contract

Main contract:

```text
contracts/skillstamp
```

Functions:

```text
initialize(admin: Address)
issue_stamp(to: Address, skill: String) -> u32
has_stamp(user: Address, skill: String) -> bool
get_stamp_count(user: Address) -> u32
get_total_stamps() -> u32
get_admin() -> Address
```

## Tech Stack

- Stellar Soroban
- Rust
- React
- TypeScript
- Vite
- Node.js
- Express
- Freighter API
- Stellar Horizon Testnet

## ImgCreator Prompt

futuristic happy digital painting with a robot owl mascot hero in a bright futuristic learning city, stamping digital certificates, creating abundance, exploring new frontiers, glowing skill badges, optimistic blockchain atmosphere, vibrant colors

## Visual

- mascot: robot owl
- setting: learning city
- physical keywords: stamping digital certificates, creating abundance, new frontiers

## Useful Links

- Stellar Developer Documentation: <https://developers.stellar.org/docs>
- Freighter Documentation: <https://docs.freighter.app/docs>
- Stellar Chain Explorer: <https://stellar.expert/explorer/testnet>
- Stellar Lab: <https://lab.stellar.org>
