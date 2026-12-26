// Build quiet surf and the occasional bell or distant horn locally.
let context, volume, timer
export function ambience(enabled) {
  if (!context) {
    context = new AudioContext()
    volume = context.createGain()
    volume.gain.value = 0
    volume.connect(context.destination)
    const noise = context.createBuffer(1, context.sampleRate * 8, context.sampleRate)
    let data = noise.getChannelData(0)
    for (let j = 0; j < data.length; j++) data[j] = Math.random() * 2 - 1
    for (let i = 0; i < 3; i++) {
      const source = context.createBufferSource(),
        filter = context.createBiquadFilter()
      source.buffer = noise
      source.loop = true
      const gain = context.createGain(),
        swell = context.createOscillator(),
        depth = context.createGain()
      filter.type = 'lowpass'
      filter.frequency.value = [360, 880, 2480][i]
      filter.Q.value = 0.3
      gain.gain.value = [0.47, 0.153, 0.036][i]
      swell.frequency.value = 0.095 + i * 0.065
      depth.gain.value = gain.gain.value * 0.72
      swell.connect(depth).connect(gain.gain)
      swell.start()
      source.connect(filter).connect(gain).connect(volume)
      source.start(0, 2 * i)
    }
  }
  const tone = (hz, t, attack, duration, level) => {
    const o = context.createOscillator(),
      g = context.createGain()
    o.frequency.value = hz
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(level, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    o.connect(g).connect(volume)
    o.start(t)
    o.stop(t + duration)
  }
  function signal(bell) {
    const t = context.currentTime + 0.23
    if (bell)
      for (const delay of [0, 0.33]) {
        for (let j = 0; j < 3; j++) tone([789, 1642, 2063][j], t + delay, 0.011, 1.88 - j * 0.31, 0.059 / (1 + j))
      }
    else {
      tone(147, t, 0.41, 3.89, 0.089)
      tone(294, t, 0.33, 3.35, 0.022)
      tone(152, t, 0.51, 3.3, 0.033)
    }
    timer = setTimeout(() => signal(!bell), 12000 + Math.random() * 9500)
  }
  clearTimeout(timer)
  if (enabled) {
    context.resume()
    signal(true)
  }
  volume.gain.setTargetAtTime(enabled ? 0.62 : 0, context.currentTime, 0.23)
}
