# Pushing a preloaded screen shows the previous screen through it (iOS)

Minimal reproduction for an expo-router issue on iOS: when a stack pushes a screen that was preloaded, the previous screen stays visible behind the new one until the push transition ends. A screen that was not preloaded pushes cleanly.

It is visible when the stack's screens are transparent (`contentStyle: { backgroundColor: 'transparent' }`), which is the case for a stack under native tabs with Liquid Glass. With opaque screens the previous screen is still there, just hidden.

Two ways to get a preloaded screen:

- `router.prefetch(href)`, then navigating to `href`.
- Opening a `Link.Preview` and dismissing it without opening it. The destination stays preloaded, so the next tap on that link pushes the preloaded screen.

## Run it

```sh
npm install
npx expo run:ios
```

## Steps

1. Tap **Message 2**. The push is clean. Go back.
2. Tap **Prefetch Message 3**, then tap **Message 3**. The inbox stays visible, dimmed, behind Message 3 for about 0.4 s. Go back.
3. Long-press **Message 1** to open its preview, tap outside to dismiss it, then tap **Message 1**. Same as step 2.

## Evidence

Frames 0.1 s apart from [`evidence/recording.mp4`](evidence/recording.mp4) (iPhone 17e simulator, iOS 27.2).

Step 1, fresh push:

![Fresh push](evidence/fresh-push.png)

Step 2, push after `router.prefetch`:

![Prefetched push](evidence/prefetched-push.png)

Step 3, push after a dismissed `Link.Preview`:

![Push after a dismissed preview](evidence/push-after-preview.png)

## Versions

- expo 58.1.2, expo-router 58.0.35, react-native-screens 4.31.0, react-native 0.88.2
- Xcode 27.2, iOS 27.2 simulator
