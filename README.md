# Scholar AI Assistant

You are an expert Product Architect, Senior UI/UX Designer, Senior React Developer, AI Engineer, and SaaS Product Builder.

Build a complete production-ready AI SaaS web application named "AI Research Paper Assistant".

This must be a real application with production-quality architecture, responsive UI, reusable components, clean code, and scalable design. Do not generate a landing page only.

--------------------------------------------------

PROJECT OVERVIEW

--------------------------------------------------

AI Research Paper Assistant helps students, researchers, faculty members, and thesis writers analyze research papers using Artificial Intelligence.

Users can upload a PDF research paper and instantly receive:

• AI Summary

• Research Metadata

• Authors

• Keywords

• DOI

• Methodology

• Dataset

• Algorithms

• Experimental Results

• Conclusion

• Future Work

• Limitations

• Citation

• AI Chat about the uploaded paper

The platform should feel like ChatGPT + Perplexity AI + Notion AI but specifically built for academic research.

--------------------------------------------------

FIXED TECH STACK

--------------------------------------------------

Frontend

• React (Vite)

• TypeScript

• Tailwind CSS

• shadcn/ui

• React Router

• React Hook Form

• TanStack Query

• Framer Motion

• Lucide React

Backend / Automation

• n8n Cloud

• Webhook-based workflows

• No custom backend server

• No Express.js

• No Flask

• No Django

• No Next.js API Routes

Database & Authentication

• Supabase PostgreSQL

• Supabase Authentication

• Row Level Security (RLS)

Storage

• Supabase Storage

• Secure PDF Storage

• Signed URLs

AI

• Google Gemini API

Hosting

Frontend

• Vercel

Automation

• n8n Cloud

Database

• Supabase Cloud

--------------------------------------------------

ARCHITECTURE

--------------------------------------------------

React frontend communicates ONLY with

• Supabase

• n8n Webhooks

All AI processing happens inside n8n workflows.

Never build a custom backend.

All business logic must be implemented through n8n.

The architecture must remain scalable so a traditional backend can be added later without changing the frontend.

--------------------------------------------------

AUTHENTICATION

--------------------------------------------------

Implement

• Register

• Login

• Logout

• Forgot Password

• Reset Password

• Email Verification

• Protected Routes

• User Profile

• Session Management

--------------------------------------------------

HOME PAGE

--------------------------------------------------

Modern SaaS Hero Section

Headline

"Understand Research Papers in Minutes with AI"

Subheadline

Upload any research paper and instantly receive summaries, citations, metadata, AI answers, and research insights.

Hero CTA

Upload Research Paper

Secondary CTA

Learn More

Include

• Hero

• Feature Cards

• Benefits

• How It Works

• Screenshots Section

• FAQ

• Testimonials Layout

• Footer

--------------------------------------------------

DASHBOARD

--------------------------------------------------

Dashboard should display

• Total Papers

• Recent Uploads

• Total Analyses

• Recent Questions

• Quick Upload

• Activity Overview

--------------------------------------------------

PDF MANAGEMENT

--------------------------------------------------

Allow users to

Upload PDF

Drag & Drop

Browse Files

Upload Progress

Preview PDF

Delete Paper

Download Original PDF

--------------------------------------------------

AI ANALYSIS

--------------------------------------------------

After upload

n8n should

Extract PDF Text

Send to Gemini

Return

Paper Title

Authors

Abstract

Keywords

DOI

Publication Year

Journal

Conference

Research Objective

Methodology

Dataset

Model

Algorithm

Results

Conclusion

Limitations

Future Work

Store everything in Supabase.

--------------------------------------------------

SUMMARY GENERATION

--------------------------------------------------

Generate

Short Summary

Detailed Summary

Bullet Summary

Key Insights

--------------------------------------------------

AI CHAT

--------------------------------------------------

Users can ask

What is the objective?

Which dataset is used?

What algorithm is proposed?

Explain methodology

Summarize conclusion

What are the limitations?

Answer only from uploaded paper.

Never hallucinate.

--------------------------------------------------

CITATION

--------------------------------------------------

Generate

APA

IEEE

MLA

Chicago

Include

Copy Button

Download Citation

Switch Format

--------------------------------------------------

KEYWORD EXTRACTION

--------------------------------------------------

Display

Technical Keywords

Research Topics

Important Concepts

Datasets

Models

Interactive keyword chips.

--------------------------------------------------

HISTORY

--------------------------------------------------

Each user has

Analysis History

Previous Uploads

Open Previous Analysis

Delete Analysis

Search History

--------------------------------------------------

PROFILE

--------------------------------------------------

Profile Page

Edit Name

Email

Password

Avatar

Account Settings

--------------------------------------------------

PAGES

--------------------------------------------------

Home

Login

Register

Dashboard

Upload Paper

Analysis

Ask AI

Citation

History

Profile

About

404

--------------------------------------------------

DESIGN STYLE

--------------------------------------------------

Modern AI SaaS

Minimal

Academic

Professional

Premium

Clean

Soft Shadows

Rounded Cards

Large White Space

Smooth Animation

Responsive

Dark Mode

Light Mode

--------------------------------------------------

BRAND COLORS

--------------------------------------------------

Use the following branding consistently.

Primary

#0F5ED7

Deep Navy

#082A66

Accent

#14B8D4

Sky Blue

#3B82F6

Background

#F8FAFC

Surface

#FFFFFF

Secondary Background

#EEF5FF

Primary Text

#082A66

Secondary Text

#334155

Muted Text

#64748B

Success

#22C55E

Warning

#F59E0B

Error

#EF4444

--------------------------------------------------

TYPOGRAPHY

--------------------------------------------------

Font

Inter

Rounded Radius

12px

Premium Button Style

Soft Shadows

Modern Cards

Glassmorphism Light

--------------------------------------------------

COMPONENTS

--------------------------------------------------

Navbar

Sidebar

Footer

Hero

Cards

Upload Component

Analysis Card

Summary Card

Citation Card

Keyword Chips

Chat Window

Profile Menu

Dropdown

Modal

Toast

Loader

Pagination

Search Bar

Theme Toggle

--------------------------------------------------

N8N WORKFLOWS

--------------------------------------------------

Workflow 1

User Upload

↓

Save PDF

↓

Create Database Record

Workflow 2

Extract PDF

↓

Gemini Analysis

↓

Metadata Extraction

↓

Save Results

Workflow 3

Generate Summary

↓

Save Summary

Workflow 4

Generate Citation

↓

Save Citation

Workflow 5

Ask AI

↓

Gemini

↓

Save Conversation

Workflow 6

History

↓

Update Dashboard

--------------------------------------------------

SECURITY

--------------------------------------------------

Use

Supabase Auth

Protected Routes

Environment Variables

Secure Storage

Signed URLs

Input Validation

Webhook Security

--------------------------------------------------

PERFORMANCE

--------------------------------------------------

Lazy Loading

Fast Navigation

Reusable Components

Responsive Design

Code Splitting

Caching

Optimized Images

--------------------------------------------------

FUTURE READY

--------------------------------------------------

Prepare architecture for

OCR

Voice Assistant

Paper Comparison

Presentation Generator

PDF Export

Word Export

Research Recommendation Engine

Team Collaboration

Premium Plans

Plagiarism Checker

Do not implement them now.

--------------------------------------------------

CODE QUALITY

--------------------------------------------------

Generate

Production-ready folder structure

Reusable React Components

Clean Architecture

TypeScript Everywhere

Maintainable Code

Accessible UI

SEO-friendly pages

Responsive Layout

Professional Dashboard

--------------------------------------------------

DO NOT BUILD

--------------------------------------------------

Do not use

Express

Flask

Django

Firebase

Next.js

Custom Backend

Dummy Data

Fake AI Responses

Placeholder Features

--------------------------------------------------

FINAL EXPECTATION

--------------------------------------------------

Generate a complete production-ready AI SaaS application with React + Vite, Tailwind CSS, shadcn/ui, Supabase, n8n Cloud, and Google Gemini API.

The website should look like a premium commercial AI product similar in quality to ChatGPT, Perplexity AI, Notion AI, and Linear while maintaining its own unique academic identity.

Use clean animations, excellent UX, reusable components, and production-quality architecture.                                                                                                                                                                                       use the attached image as the logo and for the website color theme identification

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/21ea100a-4b6b-4c94-84c8-5f5e7f699a37).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
