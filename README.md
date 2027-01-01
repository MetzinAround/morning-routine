# Morning Routine

Open [Morning Routine](https://metzinaround.github.io/morning-routine/), choose a **Visual style**,
and tap **Start**. The app remembers your choice on this device. All four styles work offline
after the app has saved its files.
Follow the figure and the timer. A beep and a short vibration (on supported phones)
tell you when to switch. Pause, go back, or skip any move that hurts.

For **Deep squat hold**, stay at a comfortable depth for 45 seconds.
Do **Arm circles forward** for 30 seconds, then **Arm circles backward**
for 30 seconds. Next, do bird dogs and cat-cow for 45 seconds each, then kneeling
rises for 60 seconds. Use a cushion under your knees if you need one.

Take as long as you need for the 20 pushups. Tap **Done** to start the 2-minute leg stretch.
Pick from the hamstring stretch, runner stretch, butterfly, or figure four. Aim for about
30 seconds per stretch. Tap a stretch to make the figure show it.
The last step reminds you to write in your own journal. The app does not save entries.
Tap **Finish** when you are done.

## Add it to your home screen

- **Pixel:** In Chrome, open the link above. Tap **⋮ > Add to Home screen > Install app**.
- **iPad:** In Safari, open the link above. Tap **Share > Add to Home Screen > Add**.
  Turn on **Open as Web App** if it appears.

Open it once from your home screen while online so it can save the files for offline use.
The site is public, but you do not need an account or an app store.

## Change the routine

Edit [routine.js](./routine.js). Each step has a name, a time in seconds,
an animation and a short message. For example, change `seconds: 120` to
`seconds: 180` on **Leg stretch** for a longer stretch. An optional `options`
list shows tappable choices under the message. Each choice has a name and an animation. Use `null` to wait
for a tap instead. To change the order, move a whole step, including its
braces and comma. Use an existing animation name. Keep **Get ready** first
and **Journal reminder** last.

Changes to `main` publish automatically through GitHub Pages. To try the timers at
10 times their normal speed, add `?speed=10` to the address.
