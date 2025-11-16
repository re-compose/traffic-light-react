# Traffic Light Component

## Metadata

- Title: Traffic Light Component
- Primary Concept: React useEffect and Timer Management
- Difficulty: Beginner
- Estimated Duration: 1–2 hours

## Problem Statement

Build a traffic light component where the lights switch from green to yellow to red after predetermined intervals and loop indefinitely. A traffic light is a state machine that cycles through different colors (states) at fixed intervals. Each color should be displayed for a specific duration before automatically transitioning to the next color in the sequence.

## Problem Details

1. Frontend: Create a config object defining each light's color, duration, and next state
2. Frontend: Red light displays for 4000ms, then transitions to green
3. Frontend: Yellow light displays for 500ms, then transitions to red
4. Frontend: Green light displays for 3000ms, then transitions to yellow
5. Frontend: Component uses `useState` to track current color
6. Frontend: Component uses `useEffect` with `setTimeout` to manage transitions
7. Frontend: Cleanup function clears timer to prevent memory leaks
8. Frontend: Only the active light displays its backgroundColor
9. Error handling/UX: Component should handle unmounting gracefully

## Use Cases

### Primary Use Case

User loads the page with a traffic light component. The light starts on green (or specified initial color). After 3000ms, it automatically transitions to yellow. After 500ms, it transitions to red. After 4000ms, it transitions back to green, and the cycle repeats indefinitely.

### Secondary Use Cases

- Component receives `initialColor` prop → That color is active on initial render
- Component unmounts while timer is active → Timer is cleaned up, no errors
- Multiple traffic light instances → Each maintains independent state and timing
- Component receives custom config → Works with any color sequence and durations

## Constraints

### Technical Constraints

| Constraint | Value | Description |
|-----------|-------|-------------|
| Frontend Port | `5173` | Vite development server |
| Backend Port | N/A | Frontend-only composition |
| API Prefix | N/A | No API used |
| Validation | N/A | No server validation required |
| UI Library | React | React 19 with TypeScript |

### Business Rules

1. Red light must display for 4000ms
2. Yellow light must display for 500ms
3. Green light must display for 3000ms
4. Sequence must loop indefinitely: green → yellow → red → green
5. Only one light can be active (colored) at a time

### Focus and Limitations

- Do:
  - Focus on `useEffect` and timer management
  - Implement proper cleanup to prevent memory leaks
  - Use TypeScript interfaces for type safety
  - Keep component reusable via props
- Don't:
  - Don't use external state management libraries
  - Don't add server code or routing
  - Don't implement pause/resume unless specified

## Input/Output Contract

### Data Format

```ts
interface LightConfig {
  backgroundColor: string;  // required - CSS color value
  duration: number;         // required - milliseconds to display
  next: string;             // required - next color key
}

interface TrafficLightConfig {
  [key: string]: LightConfig;  // e.g., { red: {...}, yellow: {...}, green: {...} }
}

interface TrafficLightProps {
  initialColor?: string;        // optional - starting color (default: 'green')
  config: TrafficLightConfig;  // required - configuration object
  layout?: 'vertical' | 'horizontal';  // optional - layout direction
}
```

### Component Behavior

- Input: `config` object and optional `initialColor`, `layout` props
- Output: Rendered traffic light with cycling colors
- State: Current color managed with `useState`
- Side Effects: `useEffect` sets up and cleans up timers

## Test Data

The component uses the following default configuration:

```ts
const config = {
  red: {
    backgroundColor: 'red',
    duration: 4000,
    next: 'green',
  },
  yellow: {
    backgroundColor: 'yellow',
    duration: 500,
    next: 'red',
  },
  green: {
    backgroundColor: 'green',
    duration: 3000,
    next: 'yellow',
  },
};
```

## Project Structure

```
traffic-light/
├── client/
│   └── src/
│       ├── App.tsx          # Main app component (creates config)
│       ├── TrafficLight.tsx  # Traffic light component (user implements)
│       ├── main.tsx         # Entry point
│       └── styles.css       # Styles
└── docs/
    └── description.md
```

## Provided Assets

- Basic HTML structure in `client/index.html`
- React setup in `client/src/main.tsx`
- Test file with mock config in `client/src/__tests__/TrafficLight.test.tsx`
- Basic CSS in `client/src/styles.css`

## Requirements Checklist

### Frontend Requirements
- [ ] Config object created with red, yellow, green colors
- [ ] Each color has `backgroundColor`, `duration`, and `next` properties
- [ ] Red: 4000ms duration, next: 'green'
- [ ] Yellow: 500ms duration, next: 'red'
- [ ] Green: 3000ms duration, next: 'yellow'
- [ ] `TrafficLight` component accepts `config` prop
- [ ] Component uses `useState` to track `currentColor`
- [ ] Component uses `useEffect` to set up timer
- [ ] Timer transitions to next color after duration
- [ ] Cleanup function clears timer on unmount
- [ ] Only active light has backgroundColor style
- [ ] Component has `aria-label` for accessibility
- [ ] TypeScript interfaces defined for props
- [ ] No console errors

## Examples

### Example 1: Basic Traffic Light Cycle

**Input:**  
```tsx
<TrafficLight config={config} initialColor="green" />
```

**Process:**  
1. Component initializes with `currentColor = 'green'`
2. `useEffect` sets timer for 3000ms
3. After 3000ms, `setCurrentColor('yellow')` is called
4. `useEffect` runs again, sets timer for 500ms
5. After 500ms, transitions to 'red'
6. After 4000ms, transitions back to 'green'
7. Cycle repeats

**Output:**  
Traffic light automatically cycles through green → yellow → red → green with correct durations.

### Example 2: Custom Initial Color

**Input:**  
```tsx
<TrafficLight config={config} initialColor="red" />
```

**Process:**  
1. Component initializes with `currentColor = 'red'`
2. Red light is active (has backgroundColor)
3. After 4000ms, transitions to 'green'
4. Continues normal cycle

**Output:**  
Traffic light starts on red, then follows normal sequence.

## Key Concepts to Understand

1. **React useEffect** — Hook for side effects like timers
2. **setTimeout** — JavaScript function to execute code after delay
3. **Cleanup Functions** — Return function from useEffect to clean up resources
4. **State Machines** — Pattern where component cycles through defined states
5. **Component Lifecycle** — Managing resources during mount/unmount

## Acceptance Criteria

Your solution is complete when:
1. Core functionality works end-to-end without errors
2. Lights cycle through correct sequence with correct durations
3. Timer cleanup prevents memory leaks
4. Only active light displays its color
5. No console errors
6. All tests pass
7. Type checks pass (`npm run typecheck`)
8. Lint passes (`npm run lint`)

## Success Signals

- On page load, traffic light displays with one active light
- Light automatically transitions to next color after correct duration
- Sequence loops indefinitely: green → yellow → red → green
- No "setState on unmounted component" errors
- No memory leaks (timers are cleaned up)

## Hints

Offer layered nudges to help learners get unstuck:

- Start by creating the config object with all three colors and their properties
- Use `useState` to track the current color
- Use `useEffect` that depends on `currentColor` to set up the timer
- Get `duration` and `next` from `config[currentColor]`
- Return a cleanup function from `useEffect` that calls `clearTimeout`
- Only apply `backgroundColor` style when `color === currentColor`

## Performance Notes

- Use fake timers in tests to avoid waiting for actual durations
- Ensure cleanup prevents memory leaks from orphaned timers
- Consider using `useRef` if you need to access timer ID outside useEffect

## Next Steps After Completion

Suggest natural follow-ups that deepen the concept:

- Add pause/resume functionality with a button
- Support custom color sequences (e.g., 4-color traffic light)
- Add smooth CSS transitions between color changes
- Implement horizontal layout option
- Add sound effects for each transition
- Create multiple synchronized traffic lights

