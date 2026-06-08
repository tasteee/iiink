# @iiink/toasts

Framework agnostic, reactive, client-side toast notification library with focus on simplicity and DX. It provides a simple and intuitive API for displaying and managing toast notifications in your product application.

```ts
import { $toasts } from "@iiink/toasts";

// Register common toasts and templates.
$toasts.register({
  savedPreferences: {
    // need an option to say whether many of this toast can be shown at once, or if showing it again should replace the existing one.
    isUnique: true,
    title: "Preferences Saved",
    description: "Your preferences have been saved successfully.",
    level: "success",
  },

  failedToSavePreferences: {
    title: "Failed to Save Preferences",
    description:
      "There was an error saving your preferences. Please try again.",
    level: "error",
  },

  copiedToClipboard: {
    title: (identifier) => `${identifier} copied to clipboard`,
    description: (identifier) =>
      `The ${identifier} has been copied to your clipboard.`,
    level: "success",
    duration: 3000,
  },
});

// Show a toast by its ID.
// These are type-safe, so you get autocompletion and
// type checking for the toast IDs and their parameters.
$toasts.show.savedPreferences();
$toasts.show.failedToSavePreferences();
$toasts.show.copiedToClipboard("URL");

// Hide a toast by its ID.
$toasts.hide.savedPreferences();

$toasts.hide.copiedToClipboard();

// This will hide all toasts that are currently visible
// that were created from that template.
```

question: should isUnique make it so subsequent shows of that toast just reset the duration of the existing one, or should the existing one transition out when the new one transitions in, like a new instance?

question: if a toast preset is not unique and we call hide on it, does it hide all or just the most recent one?
