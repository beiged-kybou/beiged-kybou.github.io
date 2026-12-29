/**
 * WHAT THIS FILE DOES
 *   Speaks a sentence with the voice built into the visitor's device. A new sentence replaces the old one.
 */
const voice = window.speechSynthesis;

export function say(text) {
  if (!voice) return;
  voice.cancel();
  voice.speak(Object.assign(new SpeechSynthesisUtterance(text), { lang: 'en-GB', rate: 1.05 }));
}

export const hush = () => voice?.cancel();
