const { input, core } = iina;

// Press-and-hold key and boost value
const HOTKEY = "Tab";
const BOOST = 3.0;

let prevSpeed = null;
let active = false;

input.onKeyDown(HOTKEY, ({ isRepeat }) => {
  if (isRepeat || active) return true;           // ignore repeats
  prevSpeed = core.status.speed;                 // remember current speed
  core.setSpeed(BOOST);                          // boost to 3×
  active = true;
  return true;                                   // swallow event so mpv/IINA don’t see it
});

input.onKeyUp(HOTKEY, () => {
  if (!active) return false;
  core.setSpeed(prevSpeed ?? 1.0);               // restore whatever it was
  prevSpeed = null;
  active = false;
  return true;
});
