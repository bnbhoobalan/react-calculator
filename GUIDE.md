# React Calculator Guide

This guide walks through the structure and logic of the calculator app so someone new to React can follow along.

## Project Overview

- `src/main.jsx` mounts the React app to the `#root` element in `index.html` and applies global styles from `index.css`.
- `src/App.jsx` renders the main `Calculator` component.
- `src/Calculator.jsx` contains all the calculator logic, UI, and state management using React hooks.

## Component Logic

### State Variables

- `display`: The current text shown on the calculator display.
- `previousValue`: Stores the value before an operation is applied.
- `operation`: Tracks the arithmetic operation selected (`+`, `-`, `*`, `/`).
- `waitingForOperand`: Indicates whether the next number input should replace the current display (after an operation is selected).

### Key Functions

- `inputNumber(num)`: Handles number button clicks. If we’re waiting for a new operand, it replaces the display; otherwise, it appends the number.
- `inputDecimal()`: Adds a decimal point to the current display if one isn’t present.
- `clear()`: Resets all state to the initial values.
- `performOperation(nextOperation)`: Saves the current display as `previousValue`, stores the operation, and prepares for the next operand.
- `calculate(firstValue, secondValue, operation)`: Performs the actual math based on the selected operation using JavaScript arithmetic.
- `handleEquals()`: Executes the stored operation with `previousValue` and the current display, then resets for the next calculation.
- `formatDisplay(value)`: Shortens long values or converts them to scientific notation so the display remains readable.

### Button Component

A small reusable `Button` component wraps each calculator button to apply consistent styling with Tailwind classes.

## UI Layout

- The app uses Tailwind CSS utility classes for layout and styling.
- Buttons are arranged using a CSS grid (`grid grid-cols-4`) and responsive sizing to keep the calculator usable on mobile and desktop.
- The equals button spans two rows to visually emphasize its importance and use all available space.

## Tailwind Setup

- Tailwind is configured in `tailwind.config.js` with the `src` directory and `index.html` included in the `content` array.
- Global Tailwind directives (`@tailwind base/components/utilities`) are added in `src/index.css`.
- Vite handles bundling and development; the Tailwind/PostCSS plugins process styles automatically.

## Running the App

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`
3. Visit the provided localhost URL to interact with the calculator.

## Suggested Next Steps

- Add keyboard support by listening for keydown events (e.g., numbers, operators, Enter).
- Include advanced operations like percentages, square roots, or memory functions.
- Hook the calculator into a larger app layout or reusable UI components.

This should give a newcomer enough context to understand how React, Tailwind CSS, and the calculator logic fit together.
