"""Shared audio-sync helper (librosa-based), used by every engine's audio.py.

Every engine's audio.py hand-picks SFX cue timestamps by ear (e.g. "tick at
9.4s"). Those are close but never exactly on the word attack they're meant to
ride. This module detects real onsets (word/consonant attacks) in the actual
rendered voiceover and snaps a hand-picked timestamp onto the nearest one, so
percussive SFX (ticks, whooshes, pops, chimes) land exactly on the beat of the
speech instead of a few dozen ms off. It intentionally does NOT touch sustained
cues (pads, drones, chord progressions) - those are paced deliberately and
snapping their start time to a transient would do more harm than good; callers
decide per-cue whether to snap (see place(..., sync=...) in audio.py).

Usage from an engine's audio.py:
    import sys; sys.path.insert(0, KIT)
    import audio_sync
    onsets = audio_sync.load_onsets('audio/vo.wav')
    t = audio_sync.snap(9.4, onsets)   # -> e.g. 9.43, if an onset falls there
"""
import numpy as np


def load_onsets(wav_path, sr=44100, window=0.12):
    """Detect onset times (seconds) in a mono/stereo wav using librosa.
    Returns an empty array (snap() then becomes a no-op) if librosa or the
    file isn't available, so this is always safe to call unconditionally."""
    try:
        import librosa
    except ImportError:
        return np.array([])
    try:
        y, _ = librosa.load(wav_path, sr=sr, mono=True)
        frames = librosa.onset.onset_detect(y=y, sr=sr, backtrack=True, units='frames')
        return librosa.frames_to_time(frames, sr=sr)
    except Exception:
        return np.array([])


def snap(t, onsets, window=0.12):
    """Return the onset nearest to t if one falls within `window` seconds,
    otherwise return t unchanged. `onsets` must be sorted (load_onsets()
    already returns them sorted)."""
    if onsets is None or len(onsets) == 0:
        return t
    i = np.searchsorted(onsets, t)
    cands = onsets[max(0, i - 1):i + 2]
    if len(cands) == 0:
        return t
    j = np.argmin(np.abs(cands - t))
    best = cands[j]
    return float(best) if abs(best - t) <= window else t
