"""Optional Vosk. Input is FINAL speech only, 16 kHz signed 16-bit mono PCM WAV."""
import json,sys,wave,vosk
model=vosk.Model(sys.argv[1])
with wave.open(sys.argv[2]) as w:
 assert (w.getframerate(),w.getnchannels(),w.getsampwidth())==(16000,1,2)
 r=vosk.KaldiRecognizer(model,16000);r.SetWords(True);allwords=[]
 while data:=w.readframes(4000):
  if r.AcceptWaveform(data):allwords.extend(json.loads(r.Result()).get('result',[]))
 allwords.extend(json.loads(r.FinalResult()).get('result',[]))
 if not allwords:raise ValueError('No detected words')
 print(json.dumps(allwords,ensure_ascii=False,indent=2))
