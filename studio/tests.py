import unittest,os,tempfile,wave
from timing import cues
from research import report
from sound import synth
class Check(unittest.TestCase):
 def test_eleven(self):
  s='[angry] GO!'
  self.assertEqual(cues(dict(characters=list(s),character_start_times_seconds=[i/30 for i in range(len(s))],character_end_times_seconds=[(i+1)/30 for i in range(len(s))])),[dict(word='GO!',frame=8,end=11,effect='hit')])
 def test_whisper(self):
  self.assertEqual(cues(dict(word_segments=[dict(word='да',start=.5,end=1)]))[0]['frame'],15)
 def test_bad(self):
  with self.assertRaises(ValueError):cues(dict(word_segments=[dict(word='no',start=.6,end=.1)]))
 def test_missing(self):
  r=report([dict(channel='A',platform='demo',title='x',views=n) for n in [None,0,10]])
  self.assertEqual([i['views'] for i in r['groups']['demo / A']],[10,0,None])
 def test_sound(self):
  with tempfile.TemporaryDirectory() as folder:
   p=folder+'/test.wav'
   def run():
    synth([(.25,'sweep',0)],1,p)
    with wave.open(p) as f:return f.readframes(48000)
   a=run();self.assertTrue(any(a));self.assertEqual(a,run())
if __name__=='__main__':unittest.main()
