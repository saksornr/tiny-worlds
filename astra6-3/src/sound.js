// Quiet water and plucked pentatonic phrases. No samples or network loads.
export function installSound(button) {
  let audio,
    master,
    active = false,
    timer,
    bar = 0
  const melody = [0, 2, 4, 7, 9, 12, 14, 16, 19]
  function init() {
    audio = new AudioContext()
    master = audio.createGain()
    master.gain.value = 0
    master.connect(audio.destination)
    const buffer = audio.createBuffer(1, 4 * audio.sampleRate, audio.sampleRate),
      data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = 2 * Math.random() - 1
    const stream = audio.createBufferSource()
    stream.buffer = buffer
    stream.loop = true
    for (const [freq, vol, Q] of [
      [820, 0.072, 0.35],
      [2800, 0.031, 1.5],
      [220, 0.168, 0.667],
    ]) {
      const filter = audio.createBiquadFilter(),
        level = audio.createGain()
      filter.type = 'bandpass'
      filter.frequency.value = freq
      filter.Q.value = Q
      level.gain.value = vol
      stream.connect(filter).connect(level).connect(master)
    }
    stream.start()
  }
  function note(f, at, vol) {
    const start = audio.currentTime + at
    for (const [ratio, k, decay] of [
      [1, 1, 3.8],
      [2.003, 0.44, 1.85],
      [3.001, 0.19, 0.814],
      [5.036, 0.052, 0.445],
    ]) {
      const osc = audio.createOscillator(),
        gate = audio.createGain()
      osc.frequency.value = f * ratio
      gate.gain.setValueAtTime(0, start)
      gate.gain.linearRampToValueAtTime(k * vol, start + 0.018)
      gate.gain.exponentialRampToValueAtTime(0.00001, start + decay)
      osc.connect(gate).connect(master)
      osc.start(start)
      osc.stop(start + decay + 0.1)
    }
  }
  function phrase() {
    const steps = [
      [0, 3, 5],
      [4, 2, 3],
      [1, 2, 6],
      [5, 3, 2, 0],
    ][bar++ % 4]
    steps.forEach((p, i) =>
      note(196 * 2 ** (melody[p] / 12), i * 0.78 + (i === 2 ? 0.46 : 0), 0.124 - i * 0.018),
    )
    timer = setTimeout(phrase, 5200 + Math.random() * 3700)
  }
  button.onclick = async () => {
    if (!audio) init()
    if (active) {
      clearTimeout(timer)
      master.gain.setTargetAtTime(0, audio.currentTime, 0.068)
      setTimeout(() => {
        if (!active) audio.suspend()
      }, 380)
    } else {
      await audio.resume()
      master.gain.setTargetAtTime(0.536, audio.currentTime, 0.15)
      phrase()
    }
    active = !active
    button.querySelector('use').setAttribute('href', active ? '#sound' : '#muted')
    button.setAttribute('aria-label', active ? 'Mute garden sounds' : 'Play garden sounds')
    button.setAttribute('aria-pressed', active)
  }
}
