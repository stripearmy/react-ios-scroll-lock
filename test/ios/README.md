# iOS scroll lock test

Compares the current `dist` build with the published 1.0.10 on a page of about 5,000 elements.

## Run it on a real iPhone

1. In the project root, build and start a server:

   ```bash
   npm install
   npm run build
   python3 -m http.server 5000
   ```

2. Get the Mac's address: `ipconfig getifaddr en0`
3. With the iPhone on the same Wi-Fi, open `http://<that address>:5000/test/ios/` in Safari.
4. Tap **Run test** and don't touch the screen until the results appear (about 1 minute).

Turn off Low Power Mode first, because it limits Safari's frame rate.

USB isn't needed to open the page. It lets you profile it from the Mac: turn on Web Inspector on the iPhone (Settings > Apps > Safari > Advanced), connect the cable, then use Safari's Develop menu on the Mac.

In the simulator, open `http://localhost:5000/test/ios/`.

## Check the lock by hand

1. Scroll the page halfway so the address bar collapses, then wait for it to stop.
2. Tap **Open / close**.
3. Swipe past the top and bottom of the modal. "background moved" should stay at 0.
4. Rotate the phone. "window" and "modal" should match.

**Version** switches between the current build and 1.0.10.
