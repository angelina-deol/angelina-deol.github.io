const SOURCE = '/audio/clicksoundeffect.mp3'
const LEADING_SILENCE = 0.05 // seconds at the start of the file
const VOLUME = 0.7

let context: AudioContext | undefined
let sound: Promise<AudioBuffer> | undefined
const file = fetch(SOURCE).then((response) => {
  if (!response.ok) throw new Error(`Click sound: ${response.status}`)
  return response.arrayBuffer()
})
file.catch(() => {}) // the site works fine without it

/** Must be called from a user gesture, which is what allows the browser to make sound. */
export async function playClick() {
  try {
    context ??= new AudioContext()
    if (context.state === 'suspended') void context.resume()
    sound ??= file.then((data) => context!.decodeAudioData(data))
    const source = context.createBufferSource()
    source.buffer = await sound
    const gain = context.createGain()
    gain.gain.value = VOLUME
    source.connect(gain).connect(context.destination)
    source.start(0, LEADING_SILENCE)
  } catch {
    // A missing sound must never break the click itself
  }
}

/** Plays the click for every link and button. Objects in the 3D scene call `playClick` directly. */
export function listenForClicks() {
  const onClick = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest('a[href], button')) void playClick()
  }
  document.addEventListener('click', onClick, true)
  return () => document.removeEventListener('click', onClick, true)
}
