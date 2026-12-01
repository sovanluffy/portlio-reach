/**
 * Bilingual Story Voice Narrator (English + Khmer)
 * Plays real MP3 audio narrations (`public/my-story-en-1.mp3`..`4.mp3` & `public/my-story-khmer-1.mp3`..`4.mp3`)
 * synchronously inside the click handler so Safari, Chrome, iOS, and Android always allow audio playback.
 */

export type VoiceLang = 'en' | 'km';

export const ENGLISH_STORY_SCRIPTS: string[] = [
  'Hello! My name is Thoun Sovannareach. I am a Junior Software Developer with hands-on experience in Full-Stack Web Development, Mobile Application Development, and System Development in Cambodia.',
  "I trained in Web and Mobile Application Development at PSE Institute, Pour un Sourire d'Enfant, earning a Professional Certificate and Level 3 Diploma focused on real-world projects and agile teamwork.",
  'Currently, I work full-time as a Software and Mobile Application Developer at IApparel International Group, building internal systems using PHP, Laravel, and modern mobile technologies.',
  'Previously, I developed a full-stack web platform for Mother Care School using React, Strapi.js, and PostgreSQL, serving as Scrum Master leading sprint planning and end-to-end deployment.'
];

export const KHMER_STORY_SCRIPTS: string[] = [
  'សួស្តី! ខ្ញុំឈ្មោះ ធួន សុវណ្ណារាជ។ ខ្ញុំជាអ្នកអភិវឌ្ឍន៍កម្មវិធីកុំព្យូទ័រ និងទូរស័ព្ទ ដែលមានបទពិសោធន៍ក្នុងការបង្កើតគេហទំព័រ កម្មវិធីទូរស័ព្ទ និងប្រព័ន្ធគ្រប់គ្រងឌីជីថលសម្រាប់សាលារៀន និងអាជីវកម្មនៅប្រទេសកម្ពុជា។',
  'ខ្ញុំបានសិក្សាជំនាញអភិវឌ្ឍន៍គេហទំព័រ និងកម្មវិធីទូរស័ព្ទ នៅវិទ្យាស្ថាន PSE ដើម្បីស្នាមញញឹមនៃកុមារ ដោយទទួលបានវិញ្ញាបនបត្រវិជ្ជាជីវៈ និងសញ្ញាបត្រកម្រិត ៣។ កម្មវិធីសិក្សានេះផ្តោតលើការអនុវត្តគម្រោងជាក់ស្តែង និងការធ្វើការងារជាក្រុម។',
  'បច្ចុប្បន្ន ខ្ញុំធ្វើការពេញម៉ោងជាអ្នកអភិវឌ្ឍន៍កម្មវិធី និងទូរស័ព្ទ នៅក្រុមហ៊ុន IApparel International Group ដោយប្រើប្រាស់ PHP, Laravel និងបច្ចេកវិទ្យាទូរស័ព្ទទំនើបៗ ដើម្បីពង្រឹងប្រតិបត្តិការអាជីវកម្ម និងសម្រួលលំហូរការងារប្រចាំថ្ងៃ។',
  'លើសពីនេះ ខ្ញុំក៏ធ្លាប់បានអភិវឌ្ឍគេហទំព័រ Full-Stack ដោយប្រើ React, Strapi.js និង PostgreSQL ព្រមទាំងដើរតួជា Scrum Master គ្រប់គ្រងគម្រោង និងដាក់ឱ្យប្រើប្រាស់ប្រព័ន្ធសម្រាប់សាលា Mother Care ផងដែរ។'
];

export interface KhmerVoiceCallbacks {
  onStart?: () => void;
  onEnd?: () => void;
  onBlocked?: () => void;
  onError?: (message: string) => void;
}

type VoiceStateListener = (isSpeaking: boolean, activeLang: VoiceLang) => void;

class KhmerStoryVoiceController {
  private audioEl: HTMLAudioElement | null = null;
  private isSpeaking = false;
  private activeLang: VoiceLang = 'km';
  private listeners = new Set<VoiceStateListener>();

  private notify() {
    this.listeners.forEach((fn) => fn(this.isSpeaking, this.activeLang));
  }

  public subscribe(listener: VoiceStateListener): () => void {
    this.listeners.add(listener);
    listener(this.isSpeaking, this.activeLang);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private getAudioUrl(slideIndex: number, voiceLang: VoiceLang): string {
    const safeIndex = Math.max(0, Math.min(slideIndex, KHMER_STORY_SCRIPTS.length - 1));
    return voiceLang === 'en'
      ? `/my-story-en-${safeIndex + 1}.mp3`
      : `/my-story-khmer-${safeIndex + 1}.mp3`;
  }

  public stop() {
    const wasSpeaking = this.isSpeaking;
    this.isSpeaking = false;

    if (this.audioEl) {
      try {
        this.audioEl.pause();
        this.audioEl.currentTime = 0;
      } catch {
        // ignore
      }
      this.audioEl = null;
    }

    if (wasSpeaking) {
      this.notify();
    }
  }

  public speakSlide(
    slideIndex: number,
    voiceLang: VoiceLang = 'km',
    callbacks?: KhmerVoiceCallbacks
  ) {
    this.stop();

    const audioUrl = this.getAudioUrl(slideIndex, voiceLang);
    const audio = new Audio(audioUrl);
    audio.volume = 1.0;
    this.audioEl = audio;
    this.activeLang = voiceLang;
    this.isSpeaking = true;
    this.notify();
    callbacks?.onStart?.();

    audio.onended = () => {
      if (this.audioEl === audio) {
        this.isSpeaking = false;
        this.audioEl = null;
        this.notify();
        callbacks?.onEnd?.();
      }
    };

    audio.onerror = () => {
      if (this.audioEl === audio) {
        this.isSpeaking = false;
        this.audioEl = null;
        this.notify();
        callbacks?.onError?.('Unable to play voice audio.');
        callbacks?.onEnd?.();
      }
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err) => {
        if (this.audioEl === audio) {
          this.isSpeaking = false;
          this.audioEl = null;
          this.notify();
          callbacks?.onBlocked?.();
          callbacks?.onError?.(err?.message || 'Audio playback blocked.');
          callbacks?.onEnd?.();
        }
      });
    }
  }

  public speakFullStory(voiceLang: VoiceLang = 'km', callbacks?: KhmerVoiceCallbacks) {
    this.stop();
    this.activeLang = voiceLang;

    const playAt = (index: number) => {
      if (index >= KHMER_STORY_SCRIPTS.length) {
        this.isSpeaking = false;
        this.audioEl = null;
        this.notify();
        callbacks?.onEnd?.();
        return;
      }

      const audioUrl = this.getAudioUrl(index, voiceLang);
      const audio = new Audio(audioUrl);
      audio.volume = 1.0;
      this.audioEl = audio;
      this.isSpeaking = true;
      this.notify();

      if (index === 0) {
        callbacks?.onStart?.();
      }

      audio.onended = () => {
        if (this.audioEl === audio) {
          playAt(index + 1);
        }
      };

      audio.onerror = () => {
        if (this.audioEl === audio) {
          this.isSpeaking = false;
          this.audioEl = null;
          this.notify();
          callbacks?.onEnd?.();
        }
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (this.audioEl === audio) {
            this.isSpeaking = false;
            this.audioEl = null;
            this.notify();
            callbacks?.onBlocked?.();
            callbacks?.onEnd?.();
          }
        });
      }
    };

    playAt(0);
  }

  public getIsSpeaking(): boolean {
    return this.isSpeaking;
  }

  public getActiveLang(): VoiceLang {
    return this.activeLang;
  }
}

export const khmerStoryVoice = new KhmerStoryVoiceController();
