# Mobile 0 - Basic of the mobile application

Four standalone Expo apps (React Native + TypeScript, Expo SDK 58, React Native 0.88).

| Folder | Exercise |
|--------|----------|
| `ex00/` | A basic display |
| `ex01/` | Say hello to the world |
| `ex02/` | Calculator design |
| `calculator_app/` | It's alive! (working calculator) |

## Running an exercise

```bash
cd mobileModule00/calculator_app          # or ex00, ex01, ex02, calculator_app
npm install
npx expo start           # scan the QR code with Expo Go (Android / iOS)
```

Other scripts in every exercise:

| Script | What it does |
|--------|--------------|
| `npm start` | Expo dev server (Expo Go QR code) |
| `npm run android` | Dev server + open on a connected Android device/emulator |
| `npm run ios` | Dev server + open in the iOS simulator (macOS only) |
| `npm run web` | Dev server + open in the browser |
| `npm test` | Jest test suite (jest-expo preset + React Native Testing Library) |

Console output (`Button pressed`, `button pressed :<label>`) appears in the terminal running `npx expo start`.

## Running the tests

```bash
cd mobileModule00/calculator_app
npm test                 # run the Jest suite
npx tsc --noEmit         # type-check
npx expo export --platform web   # prove the app bundles (writes dist/, delete afterwards)
```

Tests run in Node (no emulator needed). They render the real `App` component and press buttons with
`fireEvent.press`, then check what is on screen and what was logged. Window sizes are faked by mocking
`useWindowDimensions`, so portrait, landscape, small phones and tablets are all covered.

## Project layout

```
exNN/
├── App.tsx              # Screen
├── index.ts             # Expo entry point (registerRootComponent)
├── app.json             # Expo config ("orientation": "default" so the app rotates)
├── jest.setup.js        # Mocks react-native-safe-area-context for tests
├── __tests__/           # Jest tests
└── src/                 # ex02 / ex03 only
    ├── constants/keys.ts        # Button grid definition (labels, kinds, 2-wide "=")
    ├── hooks/useCalcLayout.ts   # Responsive sizes from window dimensions
    ├── components/Header.tsx    # "Calculator" app bar
    ├── components/Display.tsx   # Expression + result lines (shrink font, then scroll horizontally)
    ├── components/Keypad.tsx    # 4 rows of buttons that flex to fill the space
    ├── components/CalcButton.tsx# One key (percentage width so columns align)
    └── logic/                   # ex03 only - pure engine, no React
        ├── tokenizer.ts         # Text -> number/operator tokens (supports 1.5e+20)
        ├── parser.ts            # Recursive-descent parser, precedence, unary minus, div-by-zero
        ├── format.ts            # Result formatting (float rounding, exponential, Error)
        ├── input.ts             # Editing rules for each key (0, 00, ., operators, C, 40-char cap)
        └── calculator.ts        # State machine: pressKey(state, label), evaluate(expression)
```

## Evaluation checklist

### General

| Requirement | Implemented | Tested |
|-------------|-------------|--------|
| App never crashes | Parser errors are caught in `ex03/src/logic/calculator.ts` (`evaluate`); unknown keys ignored | `calculator.test.ts` "robustness" (5000 random presses, malformed input) |
| Responsive, no overflow portrait/landscape | Flex layouts, `useWindowDimensions`, `SafeAreaView`; `app.json` orientation `default` | `ex02`/`ex03` `App.test.tsx` landscape/tablet/tiny window renders, `useCalcLayout.test.tsx` |
| Scripts start/android/ios/web/test | every `package.json` | - |

### ex00 - A basic display

| Requirement | Implemented | Tested |
|-------------|-------------|--------|
| Centered text + button below | `ex00/App.tsx` | `ex00/__tests__/App.test.tsx` "renders the text and the button" |
| Press logs `Button pressed` | `ex00/App.tsx` `handlePress` | "logs \"Button pressed\" on each press" |

### ex01 - Say hello to the world

| Requirement | Implemented | Tested |
|-------------|-------------|--------|
| Press toggles text <-> `Hello World!` | `ex01/App.tsx` `showHello` state | "keeps toggling across repeated presses" (5 presses) |
| Still logs `Button pressed` | `ex01/App.tsx` `handlePress` | same test checks every log call |

### ex02 - Calculator design

| Requirement | Implemented | Tested |
|-------------|-------------|--------|
| AppBar titled `Calculator` | `src/components/Header.tsx` | "shows the \"Calculator\" app bar title" |
| Expression + result displays, both `0`, right-aligned | `src/components/Display.tsx` | "shows expression and result displays both at 0" |
| Buttons `7 8 9 C AC / 4 5 6 + - / 1 2 3 x / / 0 . 00 =` | `src/constants/keys.ts` | "defines the classic layout", "renders every button with its label" |
| Each press logs `button pressed :<label>` | `ex02/App.tsx` `handleKeyPress` | `it.each` over all 19 keys |
| Grid fills the space, fits landscape without scrolling, font scales | `Keypad.tsx`, `CalcButton.tsx`, `hooks/useCalcLayout.ts` | `useCalcLayout.test.tsx`, landscape/tablet render tests |

### ex03 - It's alive!

| Requirement | Implemented | Tested (`ex03/__tests__/`) |
|-------------|-------------|--------|
| Logs every press | `ex03/App.tsx` | `App.test.tsx` "logs every button press" |
| Leading 0 replaced, `0`+`00` stays `0` | `input.ts` `appendDigit`, `appendDoubleZero` | `calculator.test.ts` "digit entry", "00 key" |
| One `.` per number, `.` starts `0.` | `input.ts` `appendDecimal` | "decimal point" |
| Operator replacement, unary minus after x and /, `-` at start | `input.ts` `appendOperator` | "operators" |
| C deletes last char, AC resets | `input.ts` `deleteLast`, `calculator.ts` | "C and AC", UI "C deletes and AC resets" |
| `=` with precedence, left-to-right, decimals, unary minus (no eval) | `tokenizer.ts`, `parser.ts` | `parser.test.ts`, "equals" |
| Trailing operator on `=` ignored | `input.ts` `stripTrailingOperators` | "ignores a trailing operator" |
| Chaining after `=` | `calculator.ts` `startFresh` | "chaining after =" |
| Division by zero -> `Error`, next input recovers | `parser.ts`, `calculator.ts` | "division by zero", UI "shows Error on division by zero and recovers" |
| Float formatting, exponential, Infinity/NaN -> Error | `format.ts` | `format.test.ts` |
| Expression capped at 40 characters, display shrinks/scrolls | `input.ts` `MAX_EXPRESSION_LENGTH`, `Display.tsx` | "length cap", UI "caps very long input" |

## Behaviour notes (ex03)

- The 2-wide `=` key keeps the 5-column grid aligned on the last row.
- A digit or `.` pressed right after `=` starts a new expression (result goes back to `0`).
- An operator pressed right after `=` continues from the result (`2+3=` then `x` gives `5x`). After an `Error`, it starts from `0`.
- `00` after an operator adds a single `0` (a number cannot start with `00`).
- `Error` is shown for division by zero, malformed expressions, and results that overflow to Infinity.
