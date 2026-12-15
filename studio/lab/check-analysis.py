import cv2
import librosa
import numpy as np

frame = np.zeros((64, 64), dtype=np.uint8)
frame[10:30, 10:30] = 255
assert cv2.countNonZero(cv2.Canny(frame, 50, 100)) > 0
sr = 24000
samples = librosa.clicks(times=np.arange(0.5, 8, 0.5), sr=sr, length=8 * sr)
tempo, beats = librosa.beat.beat_track(y=samples, sr=sr, hop_length=240)
bpm = float(np.asarray(tempo).item())
assert abs(bpm - 120) < 4 and len(beats) >= 12
print(f'OpenCV {cv2.__version__}, librosa {librosa.__version__}, {bpm:.1f} BPM')
