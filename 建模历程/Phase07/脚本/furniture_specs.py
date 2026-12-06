"""Shared furniture dimensions in metres. Each component stores a finish and one local box."""
from collections import defaultdict


def furniture_parts(wood, green, steel, counter, yellow, felt):
    parts = defaultdict(list)
    def element(key,m,x,y,z,w,d,h):
        parts[key].append((m,x,y,z,w,d,h))
    def legs(key,m,w,d,h):
        for x in (-w/2+.06,w/2-.06):
            for y in (-d/2+.06,d/2-.06):element(key,m,x,y,0,.036,.036,h)
    for key,w,d,h,surf,leg in [('餐桌',1.55,.76,.75,wood,green),('教学双桌',1.28,.52,.74,wood,steel),('实训工作台',1.8,.76,.90,counter,steel),('阅览桌',1.65,.77,.73,wood,steel)]:
        element(key,surf,0,0,h-.043,w,d,.043);legs(key,leg,w,d,h-.043)
        element(key,leg,0,0,h-.10,w-.12,.043,.057)
    for key,surf,leg in [('餐椅',yellow,yellow),('教学椅',wood,steel)]:
        element(key,surf,0,0,.435,.425,.415,.038);legs(key,leg,.425,.415,.435)
        for x in (-.15,.15):element(key,leg,x,.169,.47,.023,.024,.31)
        element(key,surf,0,.18,.61,.405,.038,.166)
    for key,w in [('公共座椅',1.45),('前厅沙发',1.78)]:
        element(key,steel,0,0,0,w-.21,.46,.11);element(key,felt,0,0,.11,w,.64,.32);element(key,felt,0,.245,.43,w,.15,.32)
    return parts
