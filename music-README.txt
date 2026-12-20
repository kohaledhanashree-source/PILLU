Place your chosen romantic background music track in this folder as:

  public/music.mp3

It will automatically be loaded at `/music.mp3` when the user taps the mute/play
toggle button. Audio starts muted by default so mobile and desktop browsers
respect autoplay rules.

If no `music.mp3` file is present, the app gracefully plays soft WebAudio sound
effects without errors.
