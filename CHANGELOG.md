# Changelog

## 1.1.0 (unreleased)

### Check before you update

- **Focusing an element while opening its modal.** Closed modals are now hidden from the keyboard and screen readers, so calling `focus()` in the same handler that opens the modal no longer works:

  ```javascript
  setIsOpen(true);
  inputRef.current.focus(); // does nothing, the modal is still closed
  ```

  Focus it after `isOpen` has changed instead:

  ```javascript
  useEffect(() => {
    if (isOpen) inputRef.current.focus();
  }, [isOpen]);
  ```

- **`isInline` no longer sets `pointer-events`.** It used to force `pointer-events: auto` on all of its content, which overrode your own CSS. An element with `pointer-events: none` inside it now ignores taps and clicks.
- **`--isl-vh` updates only while a modal is open.** It is still set on load. This matters only if you use the variable in your own CSS.
- **`bgColor` values containing `;`, `{` or `}` are ignored**, because they could inject CSS during server rendering.

### Fixed

- `require('react-ios-scroll-lock')` no longer crashes
- Elements inside a closed modal can no longer take keyboard focus
- iPads that report themselves as a Mac are detected
- TypeScript types resolve in more setups
- Added `'use client'`, so the component can be imported from React Server Components

### Performance

- iOS no longer restyles the page on every address bar change while all modals are closed
- iOS no longer draws closed modals, which makes scrolling the page behind them smoother. Opening a very heavy modal can be slightly slower
