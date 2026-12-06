"""Facade families fitted to the Phase01 footprints. All widths and offsets are metres."""
import math
from mathutils import Vector
from geometry import frame,edges


class Envelope:
    def __init__(self,builder,mats,asset,config):
        self.b=builder
        self.m=mats
        self.a=asset
        self.c=config
        self.ring=asset['footprints_m'][0]
        self.holes=asset['courtyards_m']
        self.H=asset['design_height_m']

    def box(self,n,m,F,x1,y1,x2,y2,z1,z2):
        self.b.box(n,self.m[m],F,x1,y1,x2,y2,z1,z2)

    def beam(self,n,m,F,a,b,w,h=None):
        self.b.beam(n,self.m[m],(*F(*a[:2]),a[2]),(*F(*b[:2]),b[2]),w,h)

    def slab(self,n,m,ring,z,h,holes=()):
        self.b.slab(n,self.m[m],ring,z,h,holes)

    def glazing(self,F,x1,x2,y,z1,z2,n,metal='al',transom=True,door=False):
        # Recessed closed glass leaves and overlapping pressure caps. No image billboards.
        width=(x2-x1)/n
        face=.060 if not door else .082
        for i in range(n):
            left=x1+i*width
            self.box('独立中空玻璃外片','glass',F,left+.022,y+.042,left+width-.022,y+.062,z1+.027,z2-.027)
            self.box('压条与胶缝','gasket',F,left-.041,y+.016,left+.041,y+.041,z1,z2)
            self.box('竖梃与窗扇',metal,F,left-face/2,y-.038,left+face/2,y+.12,z1,z2)
        self.box('竖梃与窗扇',metal,F,x2-face/2,y-.038,x2+face/2,y+.12,z1,z2)
        for z in (z1+.034,z2-.034):
            self.box('框顶及下槛',metal,F,x1,y-.039,x2,y+.121,z-.033,z+.033)
        if transom:
            z=z1+min(2.5,(z2-z1)*.78) if door else z1+(z2-z1)*.73
            self.box('上亮横档',metal,F,x1,y-.034,x2,y+.11,z-.034,z+.034)
        if door:
            for i in range(n//2):
                x=x1+(i*2+1)*width
                for t in (-1,1):
                    self.box('入口拉手',metal,F,x+t*.13-.014,y-.16,x+t*.13+.014,y-.122,z1+.78,z1+1.46)
                    for z in (.82,1.42):
                        self.box('拉手支座',metal,F,x+t*.13-.014,y-.145,x+t*.13+.014,y+.05,z1+z,z1+z+.026)

    def rail(self,F,x1,x2,y,z,vertical=False,mat='steel'):
        self.box('栏杆扶手',mat,F,x1,y-.035,x2,y+.035,z+.99,z+1.05)
        count=max(1,round((x2-x1)/1.5))
        for i in range(count+1):
            x=x1+(x2-x1)*i/count
            self.box('栏杆立柱',mat,F,x-.024,y-.027,x+.024,y+.027,z,z+1.04)
        if vertical:
            n=max(1,round((x2-x1)/.145))
            for i in range(n):
                x=x1+(i+.5)*(x2-x1)/n
                self.box('细栏条',mat,F,x-.009,y-.01,x+.009,y+.01,z+.13,z+.99)
        for h in ((.12,) if vertical else (.30,.62)):
            self.box('栏杆横档',mat,F,x1,y-.014,x2,y+.014,z+h,z+h+.031)

    def base_levels(self,levels):
        for k in range(levels):
            z=.105+k*(self.H-.105)/levels
            self.slab('可见楼板','floor',self.ring,z,z+.21,self.holes)

    def facade_rows(self):
        for court,ring in enumerate([self.ring]+self.holes):
            for idx,F,L in edges(ring,bool(court)):
                yield bool(court),idx,F,L

    def teaching(self):
        c=self.c;levels=c['levels'];self.base_levels(levels)
        for court,idx,F,L in self.facade_rows():
            # West-facing ends of the two wings are solid, with a slender glazed corner return.
            end=not court and idx in c['end_edges']
            n=max(1,round(L/c['bay']))
            for k in range(levels):
                z=.12+k*(self.H-.12)/levels; top=.12+(k+1)*(self.H-.12)/levels
                if end:
                    x=L*.73
                    self.box('教学翼实墙端板','sand',F,0,-.045,x,.30,z if k else z+2.85,top)
                    if not k:self.glazing(F,0,x,.92,z+.17,z+2.9,max(2,round(x/1.55)),door=True)
                    self.glazing(F,x,L,.12,z+.19,top-.16,max(2,round((L-x)/1.4)))
                    continue
                y=c['recess'] if not court else .32
                if k==0:y+=.55
                self.box('外廊地坪与薄檐','sand',F,0,-.84 if not court else -.25,L,y+.18,z,z+.23)
                self.box('连续窗顶过梁','sand',F,0,y-.1,L,y+.27,top-.42,top)
                for j in range(n):
                    left=L*j/n; right=L*(j+1)/n
                    if not court and idx==7 and j>=n-2 and k>0:
                        self.box('临草坪翼端实墙','sand',F,left,-.84,right,-.55,z+.21,top)
                        if j==n-2:self.box('端墙转折收口','sand',F,left,-.80,left+.25,y+.25,z+.21,top)
                        continue
                    self.box('砂色框柱','sand',F,left,y-.26,left+.26,y+.28,z+.21,top)
                    self.glazing(F,left+.26,right,y,z+.21,top-.41,max(2,round((right-left)/c['sash'])),door=(k==0 and j==n//2 and not court))
                if k and not court:self.rail(F,0,L*(n-2)/n if idx==7 else L,-.74,z+.22)
                if k and idx==7 and not court:
                    end_x=L*(n-2)/n
                    low=z+.40;high=z+1.18;span=(high-low)*.69
                    for i in range(-math.ceil(span/.09),math.ceil(end_x/.09)):
                        start=i*.09
                        l=max(0,start);r1=min(end_x,start+span)
                        if r1<=l:continue
                        for direction in (-1,1):
                            h0=low if direction==1 else high
                            self.beam('菱形钢丝网','steel',F,(l,-.728,h0+direction*(l-start)/.69),(r1,-.728,h0+direction*(r1-start)/.69),.0032)
                if k==0 and L>18:
                    for j in range(n):
                        x=(j+.5)*L/n
                        self.box('首层外廊柱','sand',F,x-.18,-.32,x+.18,.10,z,top)
                if not court and idx in (1,7) and k>0 and L>22:
                    # A shallow classroom-side lining terminates long views through the teaching wings.
                    for j in range(0,n,2):
                        x=L*j/n
                        self.box('窗后浅层墙段','inner',F,x,3.18,min(L,x+L/n*.83),3.38,z+.23,top-.23)
        # Exterior side flight photographed in V3-133, beside the long river wing.
        _,F,L=list(edges(self.ring))[7]
        self.stair(F,L*.69,-2.45,1.75,24,.32,(self.H/levels)/24)

    def stair(self,F,x,y,width,count,run,rise):
        for j in range(count):
            z=.14+j*rise
            self.box('外梯踏板','precast',F,x+j*run,y,x+(j+1)*run+.016,y+width,z,z+rise)
        for side in (y+.08,y+width-.08):
            self.beam('外梯边梁','precast',F,(x,side,.13),(x+count*run,side,.13+count*rise),.18,.28)
            self.beam('外梯斜扶手','steel',F,(x,side,1.14),(x+count*run,side,1.14+count*rise),.055)
            for j in range(0,count+1,3):
                self.box('梯侧立杆','steel',F,x+j*run-.02,side-.02,x+j*run+.02,side+.02,.14+j*rise,1.15+j*rise)
        self.box('上层平台','precast',F,x+count*run,y,x+count*run+1.45,y+width,.14+count*rise-.18,.14+count*rise)

    def dining(self):
        c=self.c;levels=c['levels']
        self.slab('首层基板','floor',self.ring,.103,.18)
        # Keep an unobstructed inner volume; only the visible perimeter floor zones are solved.
        for _,idx,F,L in self.facade_rows():
            for k in range(levels):
                z=.15+k*(self.H-.15)/levels;top=.15+(k+1)*(self.H-.15)/levels
                self.box('外廊与可见餐厅楼面','floor',F,0,-.97,L,3.2,z,z+.21)
                self.box('檐口浅色板带','light',F,0,-1,L,-.81,z,z+.38)
                count=max(1,round(L/c['bay'])); bay=L/count
                for j in range(count):
                    x=j*bay;y=c['recess']
                    self.box('外侧结构壁柱','light',F,x,y-.33,x+.39,y+.37,z+.21,top)
                    self.glazing(F,x+.39,x+bay,y,z+.22,top-.39,max(2,round(bay/c['sash'])),'mint',door=(k==0 and j==count//2 and idx in (4,5)))
                if k:self.rail(F,0,L,-.89,z+.32,True,'white')
            if idx==5:
                # Green projecting glazed truss facing the central plaza, V1-049.
                a=L*.15;b=L*.88; y=-2.32
                for z in (4.62,12.76):
                    self.box('绿钢构外廊底顶','mint',F,a,y-.12,b,.84,z,z+.26)
                self.glazing(F,a,b,y+.15,4.85,12.78,8,'mint',False)
                for j in range(4):
                    left=a+j*(b-a)/4;right=a+(j+1)*(b-a)/4
                    self.box('绿色桁架立柱','mint',F,left-.1,y-.12,left+.1,y+.13,4.82,12.81)
                    self.beam('绿色桁架斜腹杆','mint',F,(left,y,4.86 if j%2 else 12.75),(right,y,12.75 if j%2 else 4.86),.19,.22)
                for x in (a,b):
                    self.box('桁架端回边','mint',F,x-.095,y,x+.095,.85,4.65,12.8)
                    self.box('绿钢廊柱','mint',F,x-.13,y+.07,x+.13,y+.39,.14,4.65)

    def training(self):
        c=self.c;levels=c['levels'];self.base_levels(levels)
        for court,idx,F,L in self.facade_rows():
            n=max(1,round(L/c['bay']));bay=L/n
            for k in range(levels):
                z=.12+(self.H-.12)*k/levels;top=.12+(self.H-.12)*(k+1)/levels
                y=c['ground_recess'] if k==0 and not court else .5
                # North lawn elevation has a two-level glazed cut, the plaza side has long slot windows.
                wide=idx==0 and not court
                sill=(.42 if wide or court else 1.60) if k else .12
                self.box('错层水平实墙带','light',F,0,-.16,L,.30,z,z+sill)
                self.box('水平悬墙下缘','light',F,0,-.17,L,.29,top-(.40 if wide or not k else 1.10),top)
                self.box('外挑楼板底面','light',F,0,-.13,L,y+.34,top-.23,top)
                for j in range(n):
                    x=j*bay
                    if k and not court and ((idx+j+2*k)%9<2) and not(wide and n*.18<j<n*.7):
                        self.box('错位封闭墙段','light',F,x,-.145,x+bay,.27,z+sill,top-.395)
                    else:
                        self.glazing(F,x,x+bay,y,z+sill,top-(.40 if wide or not k else 1.10),max(2,round(bay/c['sash'])),'carbon',transom=wide or not k,door=(not k and j==n//2 and idx in (3,4)))
                    if not k and not court:
                        self.b.post('底层圆形结构柱',self.m['precast'],F(x+bay*.42,.52),.29,z,top)
            if court and L>14:
                for k in range(1,levels):
                    z=.12+(self.H-.12)*k/levels
                    self.box('中庭公共廊板','floor',F,0,-1.10,L,.32,z,z+.18)
                    self.rail(F,0,L,-1.02,z+.18)

    def residence(self):
        c=self.c;levels=c['levels'];self.base_levels(levels)
        guyu=self.a['id']=='ZHC-007';frame_mat='cool' if guyu else 'ochre'
        for _,idx,F,L in self.facade_rows():
            n=max(1,round(L/c['bay']));bay=L/n
            gallery=idx in c['gallery_edges']
            for k in range(levels):
                z=.12+(self.H-.12)*k/levels;top=.12+(self.H-.12)*(k+1)/levels
                for j in range(n):
                    x=j*bay;right=x+bay
                    pier=bay*(.34 if guyu else .31)
                    self.box('通高露骨料墙垛','aggregate',F,x,-.11,x+pier,.31,z,top)
                    l=x+pier
                    if gallery:
                        self.box('开敞廊层板','aggregate',F,l,-.98,right,1.1,z,z+.20)
                        self.glazing(F,l,right,.92,z+.21,top-.22,2,frame_mat)
                        if k:self.rail(F,l,right,-.91,z+.21,True,'carbon')
                        continue
                    projected=k>0 and (j%3==1 if guyu else j%3==0) and L>12
                    if projected:
                        depth=.73
                        # Faceted projecting bay, white spandrel with a grey metal side return.
                        pts=[F(l,.18),F(l,-depth*.64),F(l+.32,-depth),F(right-.32,-depth),F(right,-depth*.64),F(right,.18)]
                        self.slab('折面凸窗裙板','white',pts,z,z+.97)
                        for seg,G,S in edges(pts):
                            if seg!=5:self.glazing(G,0,S,.05,z+.97,top-.10,max(1,round(S/1.25)),frame_mat,False)
                        self.slab('凸窗顶板','white',pts,top-.10,top)
                    elif k==0 and guyu and idx in (4,5) and j==n//2:
                        # Public through-opening in P20; deep interior of the residence stays closed.
                        self.box('院口顶板','aggregate',F,l,-.12,right,2.6,top-.55,top)
                    else:
                        self.box('石色窗下槛','aggregate',F,l,-.08,right,.28,z,z+(.29 if not k else .58))
                        self.box('窗顶过梁','aggregate',F,l,-.08,right,.28,top-.24,top)
                        self.glazing(F,l,right,.09,z+(.29 if not k else .58),top-.24,max(2,round((right-l)/c['sash'])),frame_mat)
                    # Opaque visual stop immediately behind room windows, not a dormitory interior.
                    if k or not guyu or j!=n//2:
                        self.box('窗后遮挡层','inner',F,l,1.60,right,1.73,z+.18,top)

    def activity(self,wp):
        west=[wp(*p) for p in [(755,402),(882,437),(849,516),(750,426)]]
        east=[wp(*p) for p in [(912,450),(1010,469),(1000,573),(899,563)]]
        for upper,r in [(False,west),(True,east)]:
            H=self.H if upper else 12.1
            ctr=sum((Vector(p) for p in r),Vector((0,0)))/len(r)
            inner=[tuple(ctr+(Vector(p)-ctr)*.79) for p in r]
            soffit_holes=[]
            if not upper:
                _,G,S=list(edges(r))[2]
                cx=S*.48
                soffit_holes=[[G(cx+u,v) for u,v in [(-5.42,.40),(5.42,.40),(5.42,6.43),(-5.42,6.43)]]]
            self.slab('上部箱体下弦板','white',r,5.16,5.46,soffit_holes)
            self.slab('平屋盖','roof',r,H-.25,H)
            if upper:
                self.slab('上层可见楼板','floor',r,10.88,11.14)
                self.slab('薄片雨棚','white',[tuple(ctr+(Vector(p)-ctr)*1.075) for p in r],4.19,4.40)
                self.slab('首层门厅地面','floor',inner,.10,.18)
                for side,G,L in edges(inner):
                    self.glazing(G,0,L,.055,.18,4.19,max(4,round(L/1.24)),'al',door=True)
                for ix,G,L in edges(r):
                    for j in range(4):
                        x=L*j/4
                        self.beam('箱体下钢斜撑','al',G,(x,.65,5.19),(x+L/8,.65,4.37),.13,.14)
                        self.beam('箱体下钢斜撑','al',G,(x+L/8,.65,4.37),(x+L/4,.65,5.19),.13,.14)
                for p in inner:
                    self.b.post('玻璃厅支柱',self.m['precast'],p,.24,.12,5.24)
            for idx,F,L in edges(r):
                majors=self.c['east_major_bays'] if upper else max(1,round(L/4.6))
                bay=L/majors
                for j in range(majors):
                    x=j*bay
                    self.box('箱体框格主柱','white',F,x-.16,-.20,x+.16,.26,5.19,H)
                    self.glazing(F,x,x+bay,.12,5.45,H-.28,self.c['panes_per_bay'] if upper else 2,'al',False)
                    if not upper:
                        self.beam('西翼通高桁架','white',F,(x,-.13,5.50 if j%2 else H-.31),(x+bay,-.13,H-.31 if j%2 else 5.50),.33,.39)
                self.box('屋面外缘型钢','white',F,0,-.20,L,.39,H-.29,H+.055)
                self.box('下弦外包框','white',F,0,-.20,L,.29,5.16,5.50)
                if upper:
                    self.box('幕墙层间横梃','al',F,0,.015,L,.20,11.08,11.22)
                    self.box('内侧层间背板','carbon',F,0,.21,L,.25,10.7,11.18)
                self.rail(F,.12,L-.12,.19,H+.015)
            if not upper:
                idx,F,L=list(edges(r))[0]
                for t in (.18,.83):
                    self.beam('落地分叉斜撑','white',F,(L*.51,.40,.12),(L*t,.40,5.33),.66,.78)
                # Above the lower landing, the flight meets the south face of the raised west wing.
                idx,G,S=list(edges(r))[2]
                top=Vector(G(S*.48,5.02));foot=Vector(G(S*.48,5.02-round((5.18-.14)/self.c['stair_rise'])*self.c['stair_run']))
                direction=top-foot;ang=math.atan2(direction.y,direction.x)
                Q=frame(foot,ang);count=round((5.18-.14)/self.c['stair_rise'])
                self.stair(Q,0,-5.35,10.70,count,self.c['stair_run'],(5.46-.14)/count)
        bridge=[wp(*p) for p in [(870,469),(911,482),(905,508),(858,492)]]
        self.slab('跨翼连桥楼面','white',bridge,5.16,5.48)
        self.slab('跨翼连桥屋面','roof',bridge,9.02,9.25)
        for idx,F,L in edges(bridge):
            if idx in (0,2):
                self.glazing(F,0,L,.08,5.46,9.04,max(2,round(L/1.62)),'al',False)
                self.beam('连桥斜撑','white',F,(0,-.03,5.5),(L,-.03,8.96),.18)

    def sports(self):
        c=self.c;r=self.ring;vec=Vector(r[3])-Vector(r[0])
        L=vec.length;D=math.dist(r[0],r[1]);F=frame(r[0],math.atan2(vec.y,vec.x));H=self.H
        self.box('大跨首层基板','floor',F,0,0,L,D,.095,.18)
        inset=c['glass_setback'];bays=c['v_bays']
        for side,d in [(0,1),(D,-1)]:
            y=side+d*inset;w=L/bays
            for i in range(bays):
                x=i*w
                self.beam('V柱清水混凝土','precast',F,(x,side,H-.32),(x+w/2,side,.16),c['v_width'],c['v_depth'])
                self.beam('V柱清水混凝土','precast',F,(x+w/2,side,.16),(x+w,side,H-.32),c['v_width'],c['v_depth'])
                for k,(z,t) in enumerate([(.18,4.15),(4.15,8.62),(8.62,13.08),(13.08,H-.30)]):
                    self.glazing(F,x+.05,x+w-.05,y,z,t,4,'carbon',transom=not k,door=(i in (3,4) and k==0 and side==0))
            self.box('幕墙上部封边','carbon',F,.35,y-.14,L-.35,y+.15,H-.48,H-.21)
        for x in (0,L-.46):
            self.box('大跨实墙端板','precast',F,x,.02,x+.46,D-.02,.12,H-.11)
        # Slabs only at the perimeter. The main hall remains free of intermediate floors.
        for y in (inset,D-inset-3.0):
            self.box('周边公共夹层','floor',F,.46,y,L-.46,y+3.,4.00,4.20)
        for j in range(1,bays):
            x=j*L/bays
            self.box('屋面可见横梁','carbon',F,x-.15,inset,x+.15,D-inset,H-.88,H-.26)

    def theatre(self,F):
        c=self.c
        # Local X=0 is the NW end of the low 8.09 m wing in the inherited section.
        self.box('低翼屋面','stone',F,0,0,12,30.4,7.85,8.09)
        self.box('低翼基板','floor',F,0,0,12,30.4,.10,.18)
        door_w=c['service_door_width']; door_h=c['service_door_height']
        for idx,G,L in edges([F(0,0),F(12,0),F(12,30.4),F(0,30.4)]):
            if idx not in (2,3):
                self.box('后台外墙','stone',G,0,0,L,.32,.10,7.91);continue
            centers=[L*.28] if idx==3 else [L*.73]
            for center in centers:
                l=center-door_w/2;t=center+door_w/2
                self.box('低翼转角石墙','stone',G,0,0,l,.38,.10,7.91)
                self.box('低翼转角石墙','stone',G,t,0,L,.38,.10,7.91)
                self.box('服务门过梁','stone',G,l,0,t,.38,door_h,7.91)
                self.box('侧门内槛','floor',G,l,-.02,t,.43,.11,.18)
                if idx==2:self.glazing(G,l,t,.30,.18,door_h,2,'carbon',False,True)
                else:
                    for i in range(2):
                        x=l+i*door_w/2
                        self.box('后台双扇门','carbon',G,x+.012,.28,x+door_w/2-.012,.35,.18,door_h-.02)
                        self.box('后台门拉手','al',G,center+(.12 if i else -.12),.20,center+(.15 if i else -.09),.30,.89,1.16)
        # Recessed public frontage and horizontal slit confirmed by P05/P06 and the plans.
        for y,z1,z2 in [(46.86,.15,3.05),(46.98,7.40,7.40+c['slit_height'])]:
            self.glazing(F,12.5,59.98,y,z1,z2,26,'carbon',False,door=z1<1)
        for x in (11.965,59.65):
            self.box('侧翼端部收口','stone',F,x,30.38,x+.32,47.50,.115,11.20 if x<12 else 7.93)
        self.box('沿街低翼内侧界面','inner',F,12.5,32.0,59.9,32.32,.12,7.95)
        self.box('公共门厅地坪','floor',F,60,-3.8,78.6,48.8,.105,.19)
        for idx,G,L in edges([F(60,-3.8),F(78.5,-3.8),F(78.5,47.98),F(60,47.98)]):
            self.glazing(G,0,L,.07,.19,3.50,max(2,round(L/1.6)),'al',door=idx==2)
        self.box('门厅后缘界面','inner',F,67,16,67.22,39,.17,3.51)
