# FitMetric

FitMetric is a modern and responsive fitness assessment web application built with Next.js and TypeScript.

The application allows users to enter basic information such as age, gender, height, weight, activity level, weekly exercise, and fitness goals. Based on these inputs, FitMetric calculates and presents a simple overview of the user's physical status.

## Features

- BMI calculation and classification
- Healthy weight range calculation
- Ideal weight estimation
- BMR calculation
- TDEE estimation
- Recommended daily calorie intake based on the user's goal
- Fitness score based on activity, exercise, and BMI
- Personalized recommendations
- Weekly exercise tracking
- Exercise type selection
- Responsive dashboard
- Light and dark mode support
- Persian / RTL user interface
- Animated UI with Framer Motion
- Client-side assessment data persistence using Session Storage

## Assessment

Users can provide:

- Age
- Gender
- Height
- Weight
- Daily activity level
- Weekly exercise hours
- Exercise types
- Fitness goal

The application uses this information to generate a personalized assessment dashboard.

## Tech Stack

- Next.js
- TypeScript
- React
- Tailwind CSS
- Framer Motion
- Lucide React
- Session Storage

## Main Calculations

FitMetric currently includes several health and fitness calculations:

- Body Mass Index (BMI)
- Healthy BMI-based weight range
- Ideal weight
- Basal Metabolic Rate (BMR)
- Total Daily Energy Expenditure (TDEE)
- Recommended calorie intake
- Fitness score

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.
