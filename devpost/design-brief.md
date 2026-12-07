---
status: approved
---

# Design brief: Chrono-Flow

<!-- Filled in by plan-lens from the learner's interview. Use the learner's words. Mark any value they didn't choose as (default). -->

## The one spatial moment
You are standing at the kitchen counter with flour on your hands, rolling out pizza dough while a pot of sauce simmers on the stove to your right. Looking down, a glowing cyan 25 cm circle lies flat under the rolling pin, with the step label just outside its top edge. A countdown ring hangs in the air over the pot. When the sauce finishes while you are still on the dough, a red chevron by the prep ring and a soft chime point you toward the pot.

## Why it belongs on glasses
- Uses: draws in the world; leaves your body free
- Why it's better than the phone or laptop version: the size guide is on the dough at true scale, so you do not reach for a ruler, and the timer stays on the burner when you look over. Floury hands never wipe off to touch a screen.

## Product or overlay
- Type: overlay. The rings, label, and timer sit on the prep and the pot. The virtual things are guides for real cooking, not a separate product.
- What the real version would sense: the counter surface and where the pot is. It does not measure the dough or recognize the food. You match the dough to the ring yourself.
- Stand-in for the preview: a life-size virtual prep counter in front of the starting view, about 1.2 m wide, waist height about 0.85 m, near edge about 50 cm in front of the start position (default), depth about 60 cm (default). A burner zone sits about 0.6 m to the right along the counter, with a minimalist procedural pot about 18 cm across and 12 cm tall (default). No "found it" recognition. Panning or walking shows the prep zone and the stove as two places in the room.

## Where things live
- Where the user is looking during the main task: down at the hands and the left prep zone of the counter.
- 25 cm dough ring: flat on the left prep zone, glowing cyan, 25 cm diameter, true scale.
- Metric ruler: flat on the counter with the dough ring during measurement steps, 0–20 cm. Sits just in front of the ring, closer to the user (default).
- Step label: a crisp, flat 3D label on the surface, angled about 30° up toward the eyes (default), light text about 2 cm cap height (default). During prep it sits just outside the top edge of the 25 cm ring, for example "Step 2: Roll dough to 25 cm". During a stove step it attaches to the pot zone, tucked right underneath the countdown ring when one is there, otherwise just beside the pot (default).
- Countdown ring: a compact 3D ring, 25 cm above the pinch hit, or 25 cm above the pot when dropped there. Cool blue and subtly dimmed while counting. World-locked, so it stays over that spot when the camera pans or walks.
- Out-of-view chevron: a small 3D arrow on the right side of the prep ring, pointing toward the pot.

## Hands and input
- Next: pinch the active step label or the prep ring. The step text updates in place. This is the preview stand-in for saying "Next".
- Drop timer: pinch anywhere else along the counter, or over the burner or pot. A countdown ring appears 25 cm above that hit. This is the preview stand-in for saying "Drop timer".
- Timer: pinch a running timer to pause it. Pinch a finished timer to dismiss it (default reading of "pauses/dismisses").
- Targets are big and highlight when aimed at.
- Voice (if any) and the button that does the same job: on the glasses, "Next" and "Drop timer" can stay as secondary triggers. In the preview, the pinches above do those jobs. The demo does not depend on voice or on gaze.

## When things show
- Step label: visible for the whole recipe, anchored to the zone the current step is about. Steps, in order: "Step 2: Roll dough to 25 cm" (prep), then "Step 3: Spread sauce" (stove), then a brief "Done — Enjoy!" badge that fades out and clears the workspace.
- Surface size guides (25 cm ring and ruler): show only during the dough-rolling step. Hide as soon as a pinch advances to "Spread sauce".
- Countdown timer: appears when dropped. Stays dim blue while counting. At zero it turns pulsing red and stays until a pinch dismisses it. Countdown length is 15 seconds (default), so the preview can reach zero without a long wait.
- If something needs attention out of view: if a timer hits zero while the pot is outside the view (you are still looking at the left prep zone), the pot ring turns pulsing red, a red chevron appears beside the prep ring pointing right toward the pot, and a gentle chime plays once (default). The chevron disappears as soon as you turn and the pulsing red timer enters the view. The timer itself stays until you pinch to dismiss it.

## Done criteria
Each one can be checked in Lens Studio's preview.
1. On launch, a life-size virtual counter is in front of the camera, with a glowing 25 cm dough ring and an angled step label flat on the left prep zone, and a pot on a burner zone about 0.6 m to the right.
2. Pinching the active step label or the prep ring advances the step text, hides the 25 cm prep ring once the step moves past dough-rolling, and shifts the label to the pot zone when the stove step begins.
3. Pinching over the pot or anywhere along the counter drops a 3D countdown ring 25 cm above that spot, and the ring stays locked in place when the preview camera pans or walks around.
4. When a timer hits zero while the camera is looking at the left prep zone, with the pot out of view, the pot ring turns pulsing red and a red chevron appears beside the prep ring pointing right. The chevron vanishes as soon as the camera pans over to the pot.
5. Pinching an active timer pauses it, and pinching a finished timer dismisses it. Completing the final step shows a brief "Done — Enjoy!" badge, then clears the workspace, with no console errors.

## Out of scope
- The 15 cm and 30 cm rings from the first idea. This version uses the 25 cm ring and the 0–20 cm ruler.
- Recognizing a real counter, dough, pot, or burner. The preview uses the virtual counter, the virtual pot, and pinch placement.
- Voice or gaze as the way to test or record the demo.
- Remembering timers or steps after the preview restarts.
- More than this one pizza-dough moment. No second recipe.

## Risks and open questions
- A pinch anywhere on the counter drops a timer, including a miss next to the step label. That wide target was chosen so one pinch gesture covers both jobs.
- Pinching a timer was also described as reset. This brief pauses a running timer and dismisses a finished one (default).
- Timer length was not chosen. 15 seconds (default).
- An earlier description had the finished timer pulse amber. The preview checks say pulsing red, so this brief uses red.
- Voice on real glasses, and whether the chime and chevron feel right over time, are feel unproven. The preview can only show the pinch path, the rooms-scale layout, and the arrow.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources
