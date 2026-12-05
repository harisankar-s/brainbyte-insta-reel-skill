# Sound effects, synthesised and timed to the animation. Writes audio/sfx.wav
import numpy as np,wave
from scipy.signal import butter,sosfilt
SR=48000;out=np.zeros((SR*50,2));rng=np.random.default_rng(4)
def add(t,x,g=1,pan=0):
    i=int(t*SR);x=x[:len(out)-i];out[i:i+len(x),0]+=x*g*(1-max(0,pan));out[i:i+len(x),1]+=x*g*(1+min(0,pan))
def T(d):return np.arange(int(d*SR))/SR
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def whoosh(d=.5,lo=300,hi=3500,peak=.55):
    n=len(T(d));x=rng.standard_normal(n);p=np.linspace(0,1,n);k=24;y=np.zeros(n)
    for j in range(k):
        c=lo*(hi/lo)**(j/(k-1));w=np.exp(-((p-j/(k-1))/.09)**2);y+=bp(x,c*.75,min(c*1.35,20000))*w
    e=np.where(p<peak,(p/peak)**2,((1-p)/(1-peak))**1.6);y*=e;return y/np.abs(y).max()
def pop(f=520,d=.11):t=T(d);return np.sin(2*np.pi*(f*t+f*.5*.02*(1-np.exp(-t/.02))))*np.exp(-t/.025)*np.minimum(1,t/.002)
def tick(f=2600):t=T(.035);return (np.sin(2*np.pi*f*t)*.6+rng.standard_normal(len(t))*.25)*np.exp(-t/.005)
def thud(f=62,d=.55):t=T(d);return np.sin(2*np.pi*(f*t+70*.035*(1-np.exp(-t/.035))))*np.exp(-t/.14)
def ding(f=1046,d=1.1):t=T(d);return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t/(.32/m)) for m,a in((1,1),(2.01,.35),(3.02,.15)))*np.minimum(1,t/.002)/1.5
def rise(d=.8):t=T(d);f=180*(5.5**(t/d));return np.sin(2*np.pi*np.cumsum(f)/SR)*(t/d)**1.5*.5+whoosh(d,300,5000,.95)*.5
def snip():
    x=np.zeros(int(.2*SR))
    for o,g in((0,.7),(.075,1)):
        t=T(.06);c=bp(rng.standard_normal(len(t)),3500,11000)*np.exp(-t/.01);i=int(o*SR);x[i:i+len(c)]+=c*g
    return x/np.abs(x).max()
add(2.2,whoosh(.85,250,3000),.22);add(2.62,ding(1318,.9),.10)
for i in range(14):add(2.78+.6*(i/14),tick(2200),.09)
add(3.9,whoosh(.45),.2);add(4.2,pop(330),.2);add(5.65,tick(1800),.14)
for i in range(6):add(7.2+i*.085,pop(420+i*55),.2,(i%3-1)*.4)
for i in range(6):add(8.12+i*.055,tick(2400+i*120),.12)
add(9.1,whoosh(.5,200,1800),.2);add(9.62,pop(240,.16),.25);add(10.05,thud(70),.34)
add(10.85,whoosh(.55,400,4500),.22)
for i in range(26):add(11.35+i*.042,tick(3000+rng.random()*700),.035)
add(12.5,whoosh(.45),.2);add(14.74,pop(260),.12);add(14.95,whoosh(.28,700,4000),.15)
add(17.24,snip(),.34);add(17.4,whoosh(.4,2500,250,.2),.18)
add(18.4,tick(1500),.14);add(18.7,whoosh(.28,700,4000),.15);add(18.95,ding(1568,.6),.06)
add(19.45,whoosh(.45),.2);add(20.78,pop(560),.18);add(21.55,whoosh(.4,300,3000),.16)
for i in range(6):add(21.75+i*.04,tick(2000+i*90),.07)
add(22.65,whoosh(.45,200,1500),.2)
for i in range(7):add(23.15+i*.08,tick(1300),.1)
add(23.7,snip(),.2);add(23.86,whoosh(.6,150,5000,.35),.36);add(23.98,thud(52,.9),.6)
for i in range(5):add(26.25+i*.08,pop(440+i*50),.15,(i-2)*.2)
add(27.1,whoosh(.4),.14);add(27.95,rise(.75),.2);add(28.68,thud(58,.7),.5);add(28.7,ding(1046,1.1),.1)
add(30.15,whoosh(.55,250,5000),.26)
for i in range(4):add(30.68+i*.09,pop(380+i*40),.13)
for i in range(4):add(31.65+i*.09,tick(2300+i*150),.1)
add(32.6,whoosh(.45,400,4000),.2);add(32.98,pop(330,.15),.22);add(33.95,pop(520),.16);add(34.2,pop(620),.16)
add(35.1,whoosh(.4),.16)
for i,t in enumerate((35.6,37.38,37.84,38.42)):add(t,ding(784*2**(i*2/12),.5),.08);add(t,pop(420),.12)
for i in range(3):add(39.25+i*.13,whoosh(.25,600,4500),.12,(i-1)*.4);add(39.42+i*.13,pop(400+i*90),.2,(i-1)*.4)
add(40.7,whoosh(.45),.18);add(42.3,whoosh(.95,500,2600),.12);add(43.42,thud(66,.5),.36);add(43.45,pop(330),.16)
add(44.75,whoosh(.4),.2)
for i in range(7):add(45.14+i*.035,tick(2100+i*110),.1)
add(45.2,thud(58,.6),.46);add(46.5,ding(1318,1.1),.1);add(46.62,ding(1760,1.1),.09)
for i in range(6):add(46.75+i*.06,pop(480+i*60),.12)
add(49.35,whoosh(.55,250,3000),.18)
out=np.tanh(out*1.1);wave_=wave.open("audio/sfx.wav","wb");wave_.setnchannels(2);wave_.setsampwidth(2);wave_.setframerate(SR);wave_.writeframes((out*32000).astype(np.int16).tobytes())
