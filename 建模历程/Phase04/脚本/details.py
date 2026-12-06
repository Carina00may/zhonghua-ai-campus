from common import *
def facilities():
    r=group('FIX04','公共设施与导向','P06 P08 P19 P22 P25 P31 P33 P35 P36');b=Builder(r)
    metal=material('炭灰喷粉金属','434945',.47,.42);inox=old('细拉丝不锈钢');white=old('浅灰烤漆金属')
    lens=material('灯具乳白面','d3d0b6',.29);red=material('暗红漆管','a74e51',.56,.31)
    def bollard(x,y,ang):
        G=frame((x,y),ang);vs=[(*G(u,v),z) for v in (-.08,.08) for u,z in [(-.11,.145),(.12,.145),(.06,.65),(-.11,.65),(-.15,.58),(.005,.55)]]
        b.mesh('折面草坪灯',metal,vs,[(5,4,3,2,1,0),tuple(range(6,12))]+[(i,(i+1)%6,(i+1)%6+6,i+6) for i in range(6)])
        b.box('藏光灯芯',lens,G,-.102,-.058,-.018,.058,.551,.568)
    for p in [(11.3,46),(11.8,60),(-33,26),(-19,20),(-6,21),(-103,55)]:bollard(*p,-.10)
    for code,k,div in [('ZHC-006',2,11),('ZHC-007',4,6)]:
        F,L=edge(code,k);span=L/div;j=9 if div==11 else 5;l=span*(j+.30);right=span*(j+1)-.03
        b.box('门前石板步道',old('浅灰板铺步道'),F,l,-5.65,right,.19,.107,.181)
        for x in (l-2.7,right+1.4):bollard(*F(x,-2.2),.35)
        for a in (l+.48,l+1.32):
            b.box('嵌铺检修口框',metal,F,a,-4.83,a+.76,-4.09,.179,.183)
            b.box('检修口同材嵌芯',old('浅灰板铺步道'),F,a+.014,-4.815,a+.746,-4.104,.181,.184)
            for dx in (.046,.714):
                for dy in (-4.78,-4.14):b.post('防滑盖螺钉',inox,F(a+dx,dy),.013,.184,.187)
        b.box('门前线性排水槽',metal,F,l-1,-5.70,right+1,-5.65,.127,.179)
        for i in range(math.ceil((right-l+2)/.12)):b.box('排水横篦',inox,F,l-1+i*.12,-5.70,l-.991+i*.12,-5.65,.175,.180)
        # Fixed to a solid pier. Text follows the legible public-function plates in P33 and P36.
        u=span*(j+.19);z=1.53;b.box('公寓铭牌与背托',white,F,u-.205,-.265,u+.205,-.230,z-.105,z+.105)
        for a in (-.17,.17):
            for h in (-.075,.075):b.box('铭牌安装点',inox,F,u+a-.01,-.269,u+a+.01,-.265,z+h-.01,z+h+.01)
        sign='女生公寓' if code.endswith('7') else '男生公寓'
        text=bpy.data.curves.new(sign,'FONT');text.font=bpy.data.fonts.load('/System/Library/Fonts/STHeiti Medium.ttc',check_existing=True)
        text.body=sign;text.size=.085;text.align_x='CENTER';text.align_y='CENTER';text.materials.append(metal)
        ob=bpy.data.objects.new(sign+' · 入口牌',text);r.users_collection[0].objects.link(ob);ob.location=(*F(u,-.27),z)
        v=Vector(F(1,0))-Vector(F(0,0));ob.rotation_euler=(math.pi/2,0,math.atan2(v.y,v.x));ob['asset_id']=code
        bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob;bpy.ops.object.convert(target='MESH');ob.parent=r
        if code.endswith('6'):
            b.slab('白色路向箭头',white,[F(u,v) for u,v in [(l,-5.35),(l+.62,-5.08),(l+.62,-5.23),(right,-5.23),(right,-5.45),(l+.62,-5.45),(l+.62,-5.60)]],.181,.183)
    for x,y,angle in [(-96,59,.40),(-47,34,.37),(-70,-46,-.60)]:
        G=frame((x,y),angle);tube(b,'庭院灯纤柱',metal,(*G(0,0),.12),(*G(0,0),3.80),.066,.042)
        b.box('扁平灯臂',metal,G,-.04,-.063,.49,.063,3.76,3.82);b.box('灯具外罩',metal,G,.18,-.14,.68,.14,3.71,3.79)
        b.box('灯具透光面',lens,G,.21,-.113,.66,.113,3.701,3.715)
    # P25: 3 + 4 red risers and two elbow outlets on each.
    for x in (-54.6,):
        for y in (-5.2,-4.6,-4.,-.8,-.2,.4,1):
            p=fieldF(x,y);tube(b,'红色双出口立管',red,(*p,.12),(*p,.66),.058)
            for sg in (-1,1):
                last=Vector((*p,.61))
                for i in range(1,7):
                    ang=i*math.pi/12;q=Vector((*fieldF(x,y+sg*.14*(1-math.cos(ang))),.61+.14*math.sin(ang)))
                    tube(b,'弯管与出水口',red,last,q,.044);last=q
                tube(b,'出口法兰',red,last,(*fieldF(x,y+sg*.188),.75),.059)
    b.finish()
def field():
    r=group('SPORT04','操场器材','P21 P23 P25 MAP W04');b=Builder(r);F=fieldF
    white=old('浅灰烤漆金属');metal=old('深灰窗框');net=material('球网灰白纤维','bdc5b5',.87)
    def seg(n,m,x,y,z,a,c,h,rad):tube(b,n,m,(*F(x,y),z),(*F(a,c),h),rad,sides=8)
    for s in (-1,1):
        y=49*s;back=y+1.60*s
        for x in (-3.4,3.4):
            seg('球门铝立柱',white,x,y,.235,x,y,2.55,.055);seg('球门上支杆',white,x,y,2.54,x,back,1.92,.033)
            seg('球门后撑',white,x,back,.237,x,back,1.92,.032)
        for yy,z in [(y,2.55),(back,1.92),(back,.25)]:seg('球门横杆',white,-3.4,yy,z,3.4,yy,z,.048)
        for j in range(36):
            x=-3.4+6.8*j/35;seg('球门网绳',net,x,y,2.49,x,back,1.89,.006);seg('球门网绳',net,x,back,1.89,x,back,.25,.006)
        for j in range(9):seg('球门网横绳',net,-3.4,back,.27+j*.20,3.4,back,.27+j*.20,.006)
    x=-45.0;y=-24;seg('照明桅杆',white,x,y,.12,x,y,16.4,.135)
    for row,n in enumerate((4,4,4,2)):
        z=14.54+row*.57
        seg('灯架横担',metal,x,y-(n*.52)/2,z,x,y+n*.52/2,z,.043)
        for j in range(n):
            dy=(j-(n-1)/2)*.56;b.box('投光灯防雨壳',metal,F,x-.15,y+dy-.225,x+.10,y+dy+.225,z-.145,z+.145)
            b.box('投光灯面板',old('阳极氧化铝'),F,x+.101,y+dy-.201,x+.112,y+dy+.201,z-.123,z+.123)
    for j in range(4):seg('弧端旗杆',white,48+j*1.7,-44,.12,48+j*1.7,-44,8.8,.047)
    hedge=material('场界深绿围护','3c5443',.84)
    b.box('远侧绿色场界',hedge,F,46.1,-50,46.23,50,.112,2.11)
    for j in range(41):b.box('围护立柱',metal,F,46.03,-50+j*2.5,46.16,-49.94+j*2.5,.11,2.13)
    for o in cc('11_SportsField').objects:o['phase04_status']='P21 P23 P25 及 MAP 校核；分道、灯距与设施尺寸为估计'
    b.finish()
