# Cirrus sky motion

Keep the sky sunny as it fades into the Horizon. When motion is enabled, the
clouds should visibly change shape within a few seconds without pointer input.

[Sky](../../app/components/media.tsx) supplies the still image. The
[Cirrus styles](../../app/styles/home.css) move two layers of mist at different
speeds over it. Each layer travels one full tile per loop. Preserve that distance
when resizing the texture so the mist wraps without a jump.

## Verify Cirrus

1. Follow the browser setup in the [test header](../../scripts/test-sky-motion.cjs).
   Set `home` to the homepage URL including its base path, without a fragment
   such as `#work`. From the project root, run `node scripts/test-sky-motion.cjs "$home"`.
2. Require a zero exit status. The test compares the same cloud 2.5 seconds
   apart. A single sliding image once passed a transform check but showed **0%
   change after horizontal alignment**. If the layout moves, check that the
   sampled area still contains clouds clear of text and controls.
3. With the browser cache disabled, load each case below in a fresh tab.
   Check the sky itself and the `coastal-mist` requests in the network panel.

| Conditions | Expected sky | Mist downloads |
| --- | --- | --- |
| 861px or wider, `hover: hover`, no motion preference | Drifting, lifting wisps | One shared texture |
| 861px or wider, `hover: none`, no motion preference | Drifting, lifting wisps | One shared texture |
| 860px or narrower | Still | None |
| Reduced motion at any width | Still | None |

Switch reduced motion on and off in both wide-screen cases. Motion
should stop and resume without a reload.
