# Interview Architect

A personal interview coach designed for UNSW Engineering students preparing for top-tier tech companies.

## Project Overview

This project is a rule-based STAR method coaching system that helps users practice behavioral interview questions. The system guides users through structuring their answers using the Situation, Task, Action, and Result framework.

## Technologies Used

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Getting Started

### Prerequisites

- Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Installation

Follow these steps:

```sh
# Step 1: Navigate to the project directory.
cd new

# Step 2: Install the necessary dependencies.
npm install

# Step 3: Start the development server with auto-reloading and an instant preview.
npm run dev
```

## Features

- **STAR Method Coaching**: Step-by-step guidance through behavioral interview answers
- **Company-Specific Practice**: Questions tailored for Google, Atlassian, and Canva
- **Performance Analytics**: Rule-based scoring on conciseness, impact, and alignment
- **Progress Tracking**: Session history and improvement trends

## Project Structure

- `src/components/` - React components for the chatbot interface
- `src/types/` - TypeScript type definitions
- `src/utils/` - Utility functions for coaching logic
- `src/data/` - Question database and company values

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint

## Notes

- This is a rule-based system with no AI/ML/NLP components
- All coaching logic is based on explicit rules and string matching
- Data is stored locally in the browser's localStorage


