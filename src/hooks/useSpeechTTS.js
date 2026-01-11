import { useState, useCallback, useRef, useEffect } from "react";
import {
  getVisemeFromWord,
  getVisemeFromChar,
  visemeMap,
} from "../utils/visemeMapper";

/**
 * Custom hook for Web Speech API with real-time viseme detection
 * @returns {object} Speech control functions and state
 */
export function useSpeechTTS() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentViseme, setCurrentViseme] = useState(visemeMap.rest);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const utteranceRef = useRef(null);
  const currentTextRef = useRef("");
  const visemeTimeoutsRef = useRef([]);

  const clearVisemeTimeouts = useCallback(() => {
    if (visemeTimeoutsRef.current && visemeTimeoutsRef.current.length > 0) {
      visemeTimeoutsRef.current.forEach((id) => clearTimeout(id));
      visemeTimeoutsRef.current = [];
    }
  }, []);

  // Load available voices
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        // Categorize voices by gender (heuristic based on name)
        const categorized = voices
          .filter((v) => v.lang.startsWith("en"))
          .map((voice) => {
            const nameLower = voice.name.toLowerCase();
            const isFemale =
              /female|woman|zira|samantha|karen|veena|jenny|hazel|aria|sara|linda|susan|catherine|victoria|natasha|emily|elizabeth|heera|moira/i.test(
                voice.name
              );
            const isMale =
              /male|man|david|mark|james|george|ryan|andrew|daniel|christopher|tony|ravi/i.test(
                voice.name
              );

            return {
              voice,
              gender: isFemale ? "female" : isMale ? "male" : "unknown",
              name: voice.name,
              lang: voice.lang,
            };
          });

        setAvailableVoices(categorized);

        // Auto-select first available voice
        if (categorized.length > 0 && !selectedVoice) {
          setSelectedVoice(categorized[0]);
        }
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [selectedVoice]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (utteranceRef.current) {
        window.speechSynthesis.cancel();
      }
      clearVisemeTimeouts();
    };
  }, [clearVisemeTimeouts]);

  /**
   * Extract the current word being spoken based on character index
   */
  const getCurrentWord = useCallback((text, charIndex) => {
    // Find word boundaries around the character index
    let start = charIndex;
    let end = charIndex;

    // Move start back to beginning of word
    while (start > 0 && /\S/.test(text[start - 1])) {
      start--;
    }

    // Move end forward to end of word
    while (end < text.length && /\S/.test(text[end])) {
      end++;
    }

    return text.substring(start, end).trim();
  }, []);

  /**
   * Schedule a sequence of visemes for a word, approximating phoneme changes
   */
  const scheduleVisemeSequence = useCallback(
    (word, options = {}) => {
      if (!word) return;

      clearVisemeTimeouts();

      const rate = options.rate || 1.0;
      const trimmed = word.trim();
      if (!trimmed) return;

      const chars = Array.from(trimmed);

      // Base duration per character, adjusted by speech rate
      const basePerChar = 80 / Math.max(rate, 0.5); // ms
      const perCharDuration = Math.min(Math.max(basePerChar, 60), 160);

      let timeOffset = 0;
      let lastViseme = null;

      chars.forEach((char) => {
        const viseme = getVisemeFromChar(char);

        // Skip if viseme doesn't change to avoid unnecessary updates
        if (viseme === lastViseme) {
          timeOffset += perCharDuration;
          return;
        }

        const timeoutId = setTimeout(() => {
          setCurrentViseme(viseme);
        }, timeOffset);

        visemeTimeoutsRef.current.push(timeoutId);
        lastViseme = viseme;
        timeOffset += perCharDuration;
      });

      // Close mouth slightly after the last character
      const resetTimeoutId = setTimeout(() => {
        setCurrentViseme(visemeMap.rest);
      }, timeOffset + perCharDuration * 0.4);

      visemeTimeoutsRef.current.push(resetTimeoutId);
    },
    [clearVisemeTimeouts]
  );

  /**
   * Speak the given text with real-time viseme updates
   */
  const speak = useCallback(
    (text, options = {}) => {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      if (!text || !text.trim()) {
        console.warn("No text provided to speak");
        return;
      }

      currentTextRef.current = text;

      // Create utterance
      const utterance = new SpeechSynthesisUtterance(text);
      utteranceRef.current = utterance;

      // Configure voice settings
      utterance.rate = options.rate || 1.0;
      utterance.pitch = options.pitch || 1.0;
      utterance.volume = options.volume || 1.0;

      // Use selected voice or custom voice name
      if (options.voiceName) {
        const voices = window.speechSynthesis.getVoices();
        const voice = voices.find((v) => v.name === options.voiceName);
        if (voice) {
          utterance.voice = voice;
          console.log("Using custom voice:", voice.name);
        }
      } else if (selectedVoice && selectedVoice.voice) {
        utterance.voice = selectedVoice.voice;
        console.log(
          "Using selected voice:",
          selectedVoice.voice.name,
          "Gender:",
          selectedVoice.gender
        );
      } else {
        console.warn("No voice selected, using default");
      }

      // Event: Speech starts
      utterance.onstart = () => {
        console.log(
          "Speech started with voice:",
          utterance.voice?.name || "default"
        );
        setIsSpeaking(true);
        setCurrentViseme(visemeMap.rest);
      };

      // Event: Word boundary - one viseme per word with reset between
      utterance.onboundary = (event) => {
        if (event.name === "word") {
          const word = getCurrentWord(currentTextRef.current, event.charIndex);
          const wordViseme = getVisemeFromWord(word);

          console.log(`Speaking word: "${word}" -> base viseme: ${wordViseme}`);

          // Use a more detailed per-character sequence for the word
          scheduleVisemeSequence(word, { rate: utterance.rate });
        }
      };

      // Event: Speech ends
      utterance.onend = () => {
        console.log("Speech ended");
        setIsSpeaking(false);
        setCurrentViseme(visemeMap.rest);
        clearVisemeTimeouts();
      };

      // Event: Error handling
      utterance.onerror = (event) => {
        console.error("Speech error:", event);
        setIsSpeaking(false);
        setCurrentViseme(visemeMap.rest);
        clearVisemeTimeouts();
      };

      // Start speaking
      window.speechSynthesis.speak(utterance);
    },
    [getCurrentWord, scheduleVisemeSequence, clearVisemeTimeouts, selectedVoice]
  );

  /**
   * Stop current speech
   */
  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setCurrentViseme(visemeMap.rest);
    clearVisemeTimeouts();
  }, [clearVisemeTimeouts]);

  /**
   * Pause current speech
   */
  const pause = useCallback(() => {
    window.speechSynthesis.pause();
  }, []);

  /**
   * Resume paused speech
   */
  const resume = useCallback(() => {
    window.speechSynthesis.resume();
  }, []);

  /**
   * Get available voices
   */
  const getVoices = useCallback(() => {
    return window.speechSynthesis.getVoices();
  }, []);

  return {
    speak,
    stop,
    pause,
    resume,
    getVoices,
    isSpeaking,
    currentViseme,
    availableVoices,
    selectedVoice,
    setSelectedVoice,
  };
}
