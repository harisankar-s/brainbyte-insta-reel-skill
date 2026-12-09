# writes src/sfx.json: sound cues anchored to spoken phrases
import json,re
w=json.load(open('audio/words.json'))
N=lambda s:re.sub(r'[^a-z0-9]','',s.lower());WN=[N(x[0]) for x in w]
def F(ph,fr=0):
    p=[N(x) for x in ph.split()]
    for i in range(fr,len(WN)):
        if WN[i:i+len(p)]==p: return i
    raise Exception(ph)
W=lambda i:w[i][1]
T=lambda ph,o=0,fr=0:round(W(F(ph,fr))+o,3)
C=[]
wh=lambda t,g=.16,d=.6,lo=180,hi=2200:C.append([t,'whoosh',g,{'d':d,'lo':lo,'hi':hi}])
pop=lambda t,g=.14,f=480:C.append([t,'pop',g,{'f':f}])
pops=lambda t,n,gap,g=.12,f=420,step=40:C.append([t,'pops',g,{'n':n,'gap':gap,'f':f,'step':step}])
ticks=lambda t,n,gap,g=.06,f=2200:C.append([t,'ticks',g,{'n':n,'gap':gap,'f':f}])
thud=lambda t,g=.3,f=70:C.append([t,'thud',g,{'f':f,'d':.5}])
ding=lambda t,g=.1,f=1320:C.append([t,'ding',g,{'f':f,'d':.6}])
rise=lambda t,g=.1,d=.8:C.append([t,'rise',g,{'d':d}])
snip=lambda t,g=.14:C.append([t,'snip',g,{}])
# hook: four word slams, each with its own object move
HS=[0,W(1)-.08,W(2)-.08,W(3)-.08]
for k,h in enumerate(HS):
    thud(h,.3 if k==0 else .24,62+6*k); wh(max(0,h-.12),.12,.35,600,5000); ticks(h,8,.02,.035,3200)
pops(.05,4,.07,.1,520,50)                          # shards slide apart
pop(HS[1]+.15,.11,560); pop(HS[1]+.3,.11,640)      # two copies split off
pops(HS[2]+.12,8,.03,.08,420,35); ding(HS[2]+.5,.06,1760)   # table slices
pops(HS[3]+.02,6,.035,.09,600,30); snip(HS[3]+.32,.1)        # machines fly in, frame snaps
wh(W(4)-.2,.15,.5); pops(W(4)-.1,4,.07,.1,480,40)  # the grid of four lands
wh(W(6)-.1,.16,.7); ticks(W(6),10,.05)             # shuffle
wh(W(8)-.05,.14,.6); pops(W(8)-.1,4,.06,.1,880,0)  # shuffle again, question marks
wh(W(11)-.15,.12,.6); ding(W(11)+.35,.08,1320)     # back in order
pops(W(13),4,.16,.12,500)
rise(W(19)-.6,.12,.6); thud(W(19)-.05,.36,48)      # one database slams in
snip(W(22)-.06,.16); thud(W(22)-.04,.22,80); pops(W(22)-.02,4,.08,.11,600,60)   # breaks into four
pop(W(23)+.05,.12,420); wh(T('say you build',-.5),.14,.6)
wh(T('a train booking',-.1),.14,.5)
for j in range(10): pop(W(33)-.1+j*.42+.85,.07,900)
pop(T('one machine',-.1),.12,380); ding(T('it works'),.09,1500)
thud(T('until tatkal',.5),.34)
CH=[T('problem 1'),T('problem 2'),T('problem 3'),T('problem 4')]
for c in CH: wh(c-.25,.2,.7,120,1800); thud(c+.02,.3,60); wh(c+1.05,.1,.5,300,3000)
rise(T('gets huge',-.2),.1,1.2); ticks(T('years of tickets'),5,.08)
pop(T('to find tomorrows'),.12,700)
for k in range(3): C.append([T('scans all',-.1)+k*.85,'whoosh',.08,{'d':.6,'lo':800,'hi':5000}])
snip(T('sliced by')); pops(T('sliced by',.15),7,.06,.1,380,30)
pop(T('still one machine'),.1,520); wh(T('now tomorrows',.2),.12,.4,400,3000); ding(T('reads one small'),.08,1760)
pop(T('old bookings'),.1,300); wh(T('drop the whole'),.14,.6,100,1200); thud(T('drop the whole',.9),.2,55)
ding(T('its 959'),.09,1100); ticks(T('its 959',.3),6,.18,.05,2600)
pops(T('lakhs of people',-.1),12,.05,.07,700,15); thud(T('cant keep up',-.3),.25)
wh(T('a full copy'),.14,.9); pop(T('on more machines'),.12,440); pop(T('one primary accepts'),.12,620)
wh(T('the replicas answer'),.1,.6); ding(T('the replicas answer',.6),.07,1980)
thud(T('primary goes down'),.32,50); wh(T('a replica steps',.1),.14,.8,300,2500); ding(T('steps up'),.1,1320)
pop(T('every booking still'),.12,300)
ding(T('10am'),.1,880); pops(T('everyone hits'),10,.07,.09,520,25)
thud(T('faster than'),.2); rise(T('too big for one disk',-.4),.1,1.0); thud(T('one disk',.2),.26)
pops(T('each copy still'),2,.2,.1,300,-60)
snip(T('so you shard',.9)); thud(T('so you shard',.95),.3,55); wh(T('divide the data',-.2),.14,.7)
for ph in ['north zone','south on another','east and west','west get']: wh(T(ph,-.1),.12,.6,250,2600); pop(T(ph,.6),.12,560)
pops(T('every shard is'),4,.14,.1,640,40); ticks(T('in parallel',-.6),8,.07,.05,2400)
pops(T('every shard has'),8,.06,.08,700,20)
pop(T('the catch'),.14,330); pop(T('want todays'),.1,600)
wh(T('ask every shard'),.12,.5,400,3000); pops(T('stitch the answers'),4,.12,.1,560,50); ding(T('stitch the answers',.9),.08,1500)
thud(T('last thing teams',-.05),.34,50)
pops(T('running a lot',-.2),12,.06,.08,500,10)
ticks(T('which one holds'),6,.27,.06,1800); thud(T('one crashes'),.26)
wh(T('the job of',-.1),.12,.8); rise(T('the job of',-.3),.1,.9); ding(T('a cluster'),.1,1320)
pop(T('your app sees'),.12,640)
for k in range(5): C.append([T('keep checking',-.3)+k*1.1,'tick',.06,{'f':1500}])
thud(T('one stops responding'),.2,60); wh(T('its replica takes'),.14,.7); ding(T('takes over',.3),.1,1760)
wh(T('so when a database',-.2),.16,.7); thud(T('struggles'),.24)
for ph in ['one huge table','too many reads','too many writes','too many machines']: wh(T(ph,-.15),.1,.45,300,2600)
for ph,fr in [('partition it',300),('replicate it',0),('shard it',0),('cluster them',0)]: pop(T(ph,fr=fr),.13,560)
for i,ph in enumerate(['slice it','copy it','split it','run it as']): pop(T(ph),.15,500+i*90)
for ph in ['save this','share it','follow for']: pop(T(ph,-.05),.15,520)
wh(T('follow for',.4),.14,.6); pop(w[-1][2]+.85,.16,760); ding(w[-1][2]+.95,.1,1980)
json.dump(C,open('src/sfx.json','w'))
print(len(C),'cues')
