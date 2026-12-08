# Nilson Marques — Cybersecurity Portfolio

Personal portfolio presenting Nilson's transition into cybersecurity, ongoing study and practical lab work. Built with Next.js 14, TypeScript and Tailwind CSS.

## Focus

- Security operations, SIEM and incident response
- Cloud security and AWS IAM
- CompTIA Security+ SY0-701 exam preparation
- GDPR, DORA, NIS2 and ISO 27001 as current study areas
- Practical work with Wazuh, Wireshark, Linux and Python

The site distinguishes completed courses from study in progress. GDPR, DORA, NIS2 and ISO 27001 are presented as learning topics, not qualifications held.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000/portfolio.

## Project structure

```text
app/            Next.js App Router, page and metadata
components/     Portfolio sections and navigation
lib/data.ts     Portfolio content and learning record
lib/types.ts    TypeScript data types
public/         Static assets
```

Update `lib/data.ts` as new labs, training and evidence are completed.

## Publish a learning note

Add an entry to `lib/notes.ts` with a unique lowercase, hyphenated slug, a topic, a title, a short summary and one or more sections. Preview locally, then commit and deploy. Each published note has its own shareable URL under `/portfolio/notes/`.

## Build

```bash
npm run build
```
