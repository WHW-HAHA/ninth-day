# Reads the frames tools/eye-check.mjs wrote: how much of the picture swings in brightness while nobody moves (GDD C.24)
import os; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".tmp", "eye"))
import numpy as np, glob
from PIL import Image
# per-tile brightness swing over 11 s, world part of the picture only
for n in ['gateTurn','gateStill','plazaTurn','plazaStill']:
    F=np.stack([np.asarray(Image.open(f).convert('L').resize((160,90)),dtype=np.float32)/255 for f in sorted(glob.glob(n+'_*.jpg'))])[:,12:72]
    t=F.reshape(len(F),6,10,16,10).mean((2,4)); s=np.percentile(t,97,axis=0)-np.percentile(t,10,axis=0)
    print(n,'tiles whose brightness swings >0.15:',round(float((s>.15).mean()),2),' >0.3:',round(float((s>.3).mean()),2),' picture mean min/max',F.mean((1,2)).min().round(3),F.mean((1,2)).max().round(3))
