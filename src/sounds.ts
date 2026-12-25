type Sound = { file: Promise<ArrayBuffer>; buffer?: Promise<AudioBuffer>; skip: number; volume: number }

/** `skip` is the quiet lead-in of the file, in seconds, so the sound lands on time. */
function load(url: string, skip: number, volume: number): Sound {
  const file = fetch(url).then((response) => {
    if (!response.ok) throw new Error(`${url}: ${response.status}`)
    return response.arrayBuffer()
  })
  file.catch(() => {}) // the site works fine without it
  return { file, skip, volume }
}

const click = load('/audio/clicksoundeffect.mp3', 0.05, 0.7)
const pug = load('/audio/pug%20sound.mp3', 0.14, 0.8)

let context: AudioContext | undefined

async function play(sound: Sound) {
  try {
    context ??= new AudioContext()
    if (context.state === 'suspended') void context.resume()
    sound.buffer ??= sound.file.then((data) => context!.decodeAudioData(data))
    const source = context.createBufferSource()
    source.buffer = await sound.buffer
    const gain = context.createGain()
    gain.gain.value = sound.volume
    source.connect(gain).connect(context.destination)
    source.start(0, sound.skip)
  } catch {
    // A missing sound must never break the interaction itself
  }
}

/** Must first be called from a user gesture, which is what allows the browser to make sound. */
export const playClick = () => void play(click)

/** Coco's reaction. Always follows a click, so sound is already allowed. */
export const playPug = () => void play(pug)

/** Plays the click for every link and button. Objects in the 3D scene call `playClick` directly. */
export function listenForClicks() {
  const onClick = (event: MouseEvent) => {
    if (event.target instanceof Element && event.target.closest('a[href], button')) playClick()
  }
  document.addEventListener('click', onClick, true)
  return () => document.removeEventListener('click', onClick, true)
}
