from collections import Counter
from io import BytesIO
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
import re
import sys
import zlib

root = Path(__file__).resolve().parent
header = """<!doctype html><html lang=en><meta charset=utf-8><title>Magic Circle Unicorn | Lunaria — The Rainbow Grimoire</title><style>html{background:#07091c}canvas{position:fixed;inset:0;margin:auto;width:min(100vw,160vh)}</style><canvas id=game width=1280 height=800></canvas><script>"""
footer = "</script>"
syntax = re.compile(r"""'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|(?:\d*\.)?\d+(?:[eE][+-]?\d+)?|[a-zA-Z_$]\w*|\+\+|--|\S""")
fixed = set("""break case catch class const continue debugger default delete do else export extends false finally for function if import in instanceof let new null of return super switch this throw true try typeof var void while with yield async await window document Math Array Object Date Number String Infinity undefined NaN Set Map AudioContext Path2D requestAnimationFrame performance parseInt addEventListener""".split())

aliases = {key:alias for alias,*keys in (line.split() for line in """A total
C pulse
D bossZ
E keyShift time
G bossX t
H lilac
J path
K ornament
L accent__crystal c__gradient color__halo dusk v__scenery_1 white
M aqua
O points
P route
Q c__barrage_1 heroZ shade v__combat_1 z__barrage z__magic z__magic_1 z__seal z__territory
R backdrop sprite
S wardZ
St originZ
T page v__magic_1 y__familiar y__fillRect y__halo y__ornament y__oval y__star y__stroke y__text
U previous
V rose
W sky
X ward
Z rise
a age_ delay__chime i__arena i__arena_1 i__barrage i__chime i__chime_1 i__crystal i__familiar i__magic i__overlay i__scenery i__seal i__star i__territory j j__familiar j__seal jump l__scenery order z__project
a1 cool
a2 lag
a4 music
a6 fullLife
al musicBus
at musicShot
b d__scenery d__seal h__fillRect h__oval h__scenery h__scenery_2 horse hue_ inside pony__familiar r__combat_1 ring__barrage_1 speed__barrage_1 u__barrage_1 z__scenery_1
bl covers project
c aim c__arena_1 c__overlay_2 delay__territory_1 font j__arena j__scenery j__territory k__seal p__arena_1 power_ q__arena_1 q__scenery r__barrage s__barrage_1 score t__gradient thin
d n__barrage_1 n__magic_1 n__seal n__territory_1 phase speed__combat_1
de frenzy
e a__arena a__arena_1 a__arena_2 a__arena_3 a__arena_4 a__arena_5 a__arena_6 a__arena_7 a__arena_8 a__barrage a__barrage_1 a__barrage_2 a__barrage_3 a__crystal_1 a__gradient a__magic_1 a__overlay_1 a__overlay_3 a__overlay_4 a__scenery_1 a__seal_1 a__territory_1 a__territory_2 b__barrage_1 b__barrage_2 b__magic boss c__fillRect col__scenery_1 col__text color__star current dz fill__oval fill__paint fill__path fill__points floorPath foot hp_ l__barrage_1 now__chime now__frame p__scenery_1 p__seal_1 poly__seal_1 poly__seal_2 q__scenery_1 r__magic r__overlay_1 s__territory_1 side size stage t__pose t__star_1 u__arena_1 v__stroke vx wink x__scenery_3 y__scenery_2 z__scenery_2
e0 stroke
e2 magic
e3 onTarget
e4 trail
e5 grace
e6 harm recover
e7 foes
e9 territory
ea sweep
ee ricochet
el scatter seal
en frame
er atan2
et checkpoint
f b__arena b__barrage b__combat b__gradient col__stroke difficulty edge__oval edge__paint edge__path edge__points event n__star poly__territory r_ second y__scenery_1
f0 oval
f3 back
g data dir hit_ j__barrage m poly__arena_1 poly__points poly__star_1 poly__territory_1 r__scenery r__scenery_1 r__seal s__arena s__crystal s__familiar s__magic s__ornament s__overlay s__pose s__project_1 s__scenery
gh sin
h cos
ht sqrt
i code col__seal d__combat_2 d__magic_1 d__scenery_1 h__gradient h__scenery_1 kind kind_ moonY r__arena r__halo r__star r__territory_1 size__familiar size__text tick u__stroke v__barrage vz w__fillRect w__oval w__territory w__territory_1 x__barrage_1 y y__pose
i0 star
i1 reject
i2 life
i4 runes
i5 bossLife x
i6 originX
ie overlay
il max
it floor
j gardens
k spectrum
l b__scenery_1 d__barrage_1 dx id mode n__arena_1 n__phase pillar point radius ray rect shoot style_ wave
l0 eye halo
l1 locked
l2 fitScore
l3 reach
l4 nodes
l5 shape
le familiar
li curves
ll draw
lo horn
m accent__arena_1 accent__overlay_1 accent__scenery_1 c__arena_3 c__overlay_1 cloth color__arena_1 r__overlay start
n turn
n0 begin
n2 PI
n6 crystal
ne combat
o a__overlay_2 align amp b__overlay_1 bar c__arena_4 center cream d__familiar_1 d__star_1 d__territory e f h__barrage hint k__magic_1 length moonX next p__magic p__oval_1 p__points_1 p__territory q__arena r__arena_1 r__barrage_1 s__combat v__barrage_1 v__crystal_1 w x__overlay_3 y__overlay_1 y__overlay_2 y__overlay_3 y__scenery_3 z_
o0 gradient volume
o1 duel hot__arena_1 hot__overlay_1 rim road
o2 bombs
o3 milk
o4 ghost
o6 burst
o7 navy
or abs
ot reload
p chapter fade tile u__magic_1
q acts level__barrage_1 verses
r R action angle__pose beat blast d__combat_1 d__overlay_1 d__overlay_2 d__overlay_3 g__arena_1 g__gradient_1 g__halo_1 h__project height j__barrage_1 j__barrage_2 k__barrage_1 k__territory_1 lifted pony__overlay_1 ring__magic_1 s__barrage_2 sway u__crystal_1 vz_ width__oval width__paint width__path width__points width__stroke y__barrage_1
r0 pose
r1 huge place playing
r2 grade
r3 face
r4 fields
r5 flash grazed_
r7 shots
r9 barrage
ra graze
re chime vx_
ri press
rr glint
rt change
s b__overlay heroX r__arena_2 tip u__combat_1 x_ x__barrage x__familiar x__fillRect x__halo x__magic x__magic_1 x__ornament x__oval x__overlay_1 x__overlay_2 x__overlay_4 x__pose x__project x__scenery_1 x__scenery_2 x__seal x__star x__stroke x__territory x__text y__gradient z__barrage_1
s5 cooldownTicks
s6 wardX
se arena
sh min
st surface
t a__star angle__arena_1 angle__arena_2 angle__magic b__territory c__arena_2 chord dash deep h__barrage_1 h__magic_1 hair height_ keys offset orb p__scenery_2 poly__arena q__points q__scenery_2 rest str t__barrage_1 t__seal t__territory_1 target u__arena u__scenery_1 x__gradient
t0 fillRect
t1 muted
t2 dashX
t3 motif
t4 jewels
t5 a__magic grazeTime
t6 rank
t7 bolts
te paint
ti key
tr hypot
ty scene
u angle_ gold power style weight
v note text
ve scenery
w dark
x level__chime_1 pen
xt step
y dashZ""".splitlines()) for key in keys}

def scoped_conflicts(tokens,keys):
    scopes = []
    def begin(parent):
        scope = [parent,set(),set(),set()]
        scopes.append(scope)
        return scope
    current = begin(None)
    i=0
    while i<len(tokens):
        token=tokens[i]
        if token=='function':
            if not keys[i+1] or tokens[i+2]!='(':
                raise ValueError('Expected named function')
            current[1].add(keys[i+1])
            current=begin(current)
            i+=3
            argument=True
            while tokens[i]!=')':
                token=tokens[i]
                if token in ('(','[','{'):
                    raise ValueError('Expected a simple default value')
                if argument:
                    if not keys[i]:
                        raise ValueError('Expected a parameter name')
                    current[1].add(keys[i])
                elif keys[i]:
                    current[3].add(keys[i])
                    current[0][3].add(keys[i])
                argument=token==','
                i+=1
            if tokens[i+1]!='{':
                raise ValueError('Expected function body')
            i+=2
            continue
        if token=='{':
            current=begin(current)
        if token=='}':
            current=current[0]
        if token in ('let','const'):
            loop = tokens[i-1]=='('
            j,depth=i+1,0
            while j<len(tokens):
                t=tokens[j]
                if not depth:
                    if t in (';', 'of', 'in', ')'):
                        break
                    if tokens[j-1] in ('let','const',','):
                        if not keys[j]:
                            raise ValueError('Expected a simple binding')
                        current[2 if loop else 1].add(keys[j])
                depth+=(t in ('[','(','{'))-(t in (']',')','}'))
                j+=1
        if token=='=' and tokens[i+1:i+2]==['>']:
            if tokens[i-1]==')':
                j=i-2
                while tokens[j]!='(':
                    if keys[j]:
                        current[2].add(keys[j])
                    elif tokens[j]!=',':
                        raise ValueError('Expected simple arrow parameters')
                    j-=1
            elif keys[i-1]:
                current[2].add(keys[i-1])
        if keys[i] and not token.endswith('_'):
            current[3].add(token)
        i+=1
    if current is not scopes[0]:
        raise ValueError('Unbalanced blocks')
    groups=[]
    for parent,bindings,nested,references in reversed(scopes):
        groups.append(bindings|nested|references)
        if parent:
            outer=set()
            ancestor=parent
            while ancestor:
                outer.update(ancestor[1],ancestor[2])
                ancestor=ancestor[0]
            parent[3].update(references-bindings-(nested-outer))
    return groups

def split_block_locals(tokens):
    stack, stop, parent, index = [], {}, {}, {}
    for i,t in enumerate(tokens):
        if t=='let' and stack:
            parent[i]=stack[-1]
        if t in ('{','('):
            stack.append(i)
        if t in ('}',')'):
            stop[stack.pop()]=i
    original=tokens[:]
    for i,block in parent.items():
        if original[block]=='(':
            continue
        last=stop[block]
        depth=0
        for j in range(i+1,last):
            t=original[j]
            if not depth:
                if t in (';', 'of', 'in', ')'):
                    break
                if original[j-1] in ('let',',') and '__' in t:
                    index[t]=index.get(t,0)+1
                    k=t+'_'+str(index[t])
                    old=tokens[j]
                    if k in aliases:
                        for u in range(block+1,last):
                            if tokens[u]==old and tokens[u-1]!='.':
                                tokens[u]=k
            depth+=(t in ('[','(','{'))-(t in (']',')','}'))


def compact(source, alphabet=54):
    tokens = syntax.findall(source)
    if alphabet is None:
        local = {re.sub(r"_[0-9]+$", "", key) for key in aliases}
        scope = None
        depth = 0
        for i,token in enumerate(tokens):
            if not depth and token=='function':
                scope=tokens[i+1]
            if scope and token+'__'+scope in local and tokens[i-1]!='.':
                tokens[i]=token+'__'+scope
            depth+=(token=='{')-(token=='}')
            if not depth and token=='}':
                scope=None
        split_block_locals(tokens)
    counts = Counter()
    literals = Counter()
    properties, public = set(), set()
    keys = []
    for i, token in enumerate(tokens):
        rename = re.fullmatch(r'[a-zA-Z_$]\w*', token) and token not in fixed
        if rename and token.endswith('_'):
            if tokens[i-1] != '.' and tokens[i+1] != ':':
                raise ValueError('Reserve trailing underscores for private fields')
            properties.add(token)
        elif not rename or tokens[i-1] == '.':
            if tokens[i-1] == '.':
                public.add(token)
            rename = False
        keys.append(token if rename else None)
        if rename:
            counts[token] += 1
        else:
            literals.update(token)
    groups = scoped_conflicts(tokens,keys)+[properties]
    conflicts = {key:set() for key in counts}
    for group in groups:
        for key in group:
            conflicts[key].update(group)
    letters = sorted('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$',key=lambda c:-literals[c])
    letters = letters[:alphabet or 54]
    names = letters + [c+str(i) for c in letters for i in range(10)]
    mapping = {}
    if alphabet is None:
        for key, count in counts.most_common():
            name = aliases.get(key)
            if name is None or name in fixed or (key in properties and name in public):
                continue
            if all(mapping.get(other)!=name for other in conflicts[key]):
                mapping[key] = name
    for key, count in counts.most_common():
        if key in mapping:
            continue
        blocked = {mapping[n] for n in conflicts[key] if n in mapping}
        if key in properties:
            blocked.update(public)
        mapping[key] = next(n for n in names if n not in blocked)
    result = []
    last = ''
    for i, token in enumerate(tokens):
        if token == ';' and tokens[i+1:i+2] == ['}']:
            continue
        if token in ('true', 'false') and tokens[i-1] in ('=', ',', 'return') and tokens[i+1:i+2] in ([';'], [','], [')']):
            token = '!0' if token=='true' else '!1'
        else:
            token = mapping.get(keys[i],token)
        if last and ((last[-1].isalnum() or last[-1] in '_$') and (token[0].isalnum() or token[0] in '_$') or last[-1] == token[0] and token[0] in '+-'):
            result.append(' ')
        result.append(token)
        last = token
    return ''.join(result)

def ranges(extras, start):
    lookup = []
    base = []
    for symbol, bits in enumerate(extras, start):
        base.append(len(lookup))
        lookup.extend([symbol]*(1<<bits))
    return lookup, base

length_bits = [max(0, i//4-1) for i in range(28)] + [0]
distance_bits = [max(0, i//2-1) for i in range(30)]
length_code, length_base = ranges(length_bits, 257)
length_code = [0]*3 + length_code[:255] + [285]
length_base = [v+3 for v in length_base[:-1]]+[258]
distance_code, distance_base = ranges(distance_bits, 0)
distance_code = [0] + distance_code
distance_base = [v+1 for v in distance_base]
code_order = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]

def lengths(counts, size, limit):
    extra = 0
    while True:
        queue = [(count+extra,[i]) for i,count in counts.items() if count]
        result = [0]*size
        if len(queue)==1:
            result[queue[0][1][0]] = 1
            return result
        while len(queue)>1:
            queue.sort(reverse=True)
            a, first = queue.pop()
            b, second = queue.pop()
            both = first + second
            for sym in both:
                result[sym] += 1
            queue.append((a+b,both))
        if max(result)<=limit:
            return result
        extra = extra*2 + 1

def codes(widths):
    table = {}
    value = 0
    previous = 0
    for width, symbol in sorted((w,s) for s,w in enumerate(widths) if w):
        value <<= width-previous
        previous = width
        table[symbol] = (int(format(value, '0'+str(width)+'b')[::-1],2),width)
        value += 1
    return table

def matches(data):
    seen = {}
    result = []
    for i in range(len(data)):
        current = []
        result.append(current)
        limit = min(258,len(data)-i)
        if limit<3:
            continue
        best = 2
        previous = seen.setdefault(data[i:i+3],[])
        for pos in reversed(previous):
            distance = i-pos
            if distance>32768:
                break
            if best>2 and data[pos+best]!=data[i+best]:
                continue
            n=3
            while n<limit and data[pos+n]==data[i+n]:
                n+=1
            if n>best:
                current.append((best+1,n+1,distance,distance_code[distance]))
                best=n
                if n==limit:
                    break
        previous.append(i)
    return result

def shortest(data,options,literal_cost,distance_cost):
    sizes = [literal_cost[length_code[n]]+length_bits[length_code[n]-257] if n>=3 else 0 for n in range(259)]
    dist_cost = [distance_cost[i]+distance_bits[i] for i in range(30)]
    cost = [0]*(len(data)+1)
    steps = [None]*len(data)
    for i in range(len(data)-1,-1,-1):
        best = literal_cost[data[i]]+cost[i+1]
        for start,stop,distance,index in options[i]:
            charge = dist_cost[index]
            for n in range(start,stop):
                score = sizes[n]+charge+cost[i+n]
                if score<best:
                    steps[i] = (n,distance)
                    best = score
        cost[i] = best
    i=0
    stream=[]
    lit=Counter([256])
    dist=Counter()
    while i<len(data):
        if steps[i] is None:
            lit[data[i]]+=1
            stream.append((data[i],0,0))
            i+=1
        else:
            n,d=steps[i]
            c=length_code[n]
            stream.append((c,n,d))
            lit[c]+=1
            dist[distance_code[d]]+=1
            i+=n
    stream.append((256,0,0))
    return stream,lit,dist

def runs(widths):
    result=[]
    i=0
    while i<len(widths):
        value=widths[i]
        n=1
        while i+n<len(widths) and widths[i+n]==value:
            n+=1
        i+=n
        if value:
            result.append((value,0,0))
            n-=1
        while n>=3:
            if value:
                count=min(6,n)
                result.append((16,count-3,2))
            elif n<11:
                count=n
                result.append((17,count-3,3))
            else:
                count=min(138,n)
                result.append((18,count-11,7))
            n-=count
        result.extend([(value,0,0)]*n)
    return result

def encode(stream,lit,dist,final):
    output=bytearray()
    buffer=bits=0
    def write(value,width):
        nonlocal buffer,bits
        buffer|=value<<bits
        bits+=width
        while bits>=8:
            output.append(buffer&255)
            bits-=8
            buffer>>=8
    literal_lengths=lengths(lit,max(lit)+1,15)
    dist_lengths=lengths(dist,max(dist,default=0)+1,15)
    entries=runs(literal_lengths+dist_lengths)
    weights=Counter(s for s,x,k in entries)
    sizes=lengths(weights,19,7)
    count=max(4,max(code_order.index(i) for i in weights)+1)
    write(4+int(final),3)
    write(len(literal_lengths)-257,5)
    write(len(dist_lengths)-1,5)
    write(count-4,4)
    for i in code_order[:count]:
        write(sizes[i],3)
    codesizes=codes(sizes)
    for symbol,value,width in entries:
        write(*codesizes[symbol])
        write(value,width)
    literals=codes(literal_lengths)
    distances=codes(dist_lengths)
    for symbol,n,d in stream:
        write(*literals[symbol])
        if d:
            index=distance_code[d]
            write(n-length_base[symbol-257],length_bits[symbol-257])
            write(*distances[index])
            write(d-distance_base[index],distance_bits[index])
    size = len(output)*8+bits
    if bits:
        output.append(buffer)
    return int.from_bytes(output, "little"), size


def compress_block(data, options, final):
    literal_cost = [8]*144 + [9]*112 + [7]*24 + [8]*6
    distance_cost = [5]*30
    best = None
    for step in range(14):
        stream, literals, distances = shortest(data, options, literal_cost, distance_cost)
        block = encode(stream, literals, distances, final)
        if best is None or block[1] < best[1]:
            best = block
        next_cost = [size or 15 for size in lengths(literals, 286, 15)]
        next_distance = [size or 15 for size in lengths(distances, 30, 15)]
        if (next_cost, next_distance) == (literal_cost, distance_cost):
            break
        literal_cost, distance_cost = next_cost, next_distance
    return best

def group_script(body):
    ordinary, prose, logic, shapes = [], [], [], []
    layout = "chime overlay text ricochet frenzy frame recover start begin step phase magic combat territory barrage scenery seal crystal arena points oval paint fillRect path draw back stroke halo gradient star project pose ornament horn familiar"
    priority = {aliases[key]:order for order,key in enumerate(layout.split())}
    def position(function):
        return priority.get(function[9:function.index('(')],len(priority))
    depth = parens = end = 0
    start = None
    for match in syntax.finditer(body):
        token = match[0]
        if not depth and not parens and token == 'function':
            if match.start() and body[match.start()-1] not in ';}':
                raise ValueError('Expected a top-level function declaration')
            start = match.start()
            ordinary.append(body[end:start])
        depth += (token=='{') - (token=='}')
        parens += (token=='(') - (token==')')
        if token=='}' and depth==parens==0 and start is not None:
            end = match.end()
            function = body[start:end]
            strings = sum(len(t) for t in syntax.findall(function) if t[0] in ('"', "'"))
            density = strings/len(function)
            target = shapes if density >= .4 else prose if density >= .15 else logic
            target.append(function)
            start = None
    ordinary.append(body[end:])
    prose.sort(key=position)
    logic.sort(key=position)
    begin = header + "(()=>{'use strict';"
    finish = '})()' + footer
    paths = []
    def extract(match):
        token = match[0]
        if token not in paths:
            paths.append(token)
        return str(paths.index(token))
    def pack_call(match):
        original = match[0]
        return re.sub(r"'M[-0-9 QCLZVHM]+'",extract,original)
    script = begin + ''.join(ordinary+prose)
    artwork = ''.join(logic+shapes)
    if 'Ua' in syntax.findall(body):
        raise ValueError('Path index collision')
    calls = r"(?<![.\w$])" + re.escape(aliases['path']) + r"\([^,;()]+,"
    code = re.sub(calls,pack_call,artwork)
    if paths:
        code,n = re.subn(r'new Path2D\((\w+)\)',r'new Path2D(Ua[\1]??\1)',code)
        if n!=1:
            raise ValueError('Expected one cached path constructor')
    table = 'let Ua=['+','.join(paths)+'];'
    return [script.encode(),code.encode(),(table+finish).encode()]

def deflate(groups):
    data = b''.join(groups)
    options = matches(data)
    packed = bits = start = 0
    for block in groups:
        if not block:
            continue
        end = start+len(block)
        local = options[start:end]
        for i in range(max(0,len(block)-257),len(block)):
            local[i] = [(n,min(stop,len(block)-i+1),d,c) for n,stop,d,c in local[i] if n<=len(block)-i]
        value, length = compress_block(block,local,end==len(data))
        packed |= value<<bits
        bits += length
        start = end
    stream = packed.to_bytes((bits+7)//8, 'little')
    if zlib.decompress(stream,-15)!=data:
        raise ValueError('DEFLATE byte mismatch')
    return stream

def package_html(data,compressed):
    name = b'index.html'
    def word(value):
        return value.to_bytes(2, 'little')
    def integer(value):
        return value.to_bytes(4, 'little')
    date = ((2026-1980)<<9) | (12<<5) | 18
    common = (word(20) + word(0) + word(8) + word(0) + word(date)
              + integer(zlib.crc32(data)) + integer(len(compressed)) + integer(len(data))
              + word(len(name)) + word(0))
    entry = b'PK\x03\x04' + common + name + compressed
    central = b'PK\x01\x02' + word(20) + common + bytes(14) + name
    end = (b'PK\x05\x06' + bytes(4) + word(1) + word(1)
           + integer(len(central)) + integer(len(entry)) + word(0))
    package = entry + central + end
    with ZipFile(BytesIO(package)) as check:
        if check.namelist()!=['index.html'] or check.read('index.html')!=data:
            raise ValueError('ZIP byte mismatch')
    return package

def licensed_archive(package,data,terms):
    output = BytesIO(package)
    with ZipFile(output,'a') as archive:
        info = ZipInfo('LICENSE.md',(2026,12,21,0,0,0))
        info.create_system = 0
        info.external_attr = 0o100644 << 16
        archive.writestr(info,terms,compress_type=ZIP_DEFLATED,compresslevel=9)
    with ZipFile(output) as check:
        if (check.namelist()!=['index.html','LICENSE.md'] or
                check.read('index.html')!=data or check.read('LICENSE.md')!=terms):
            raise ValueError('Licensed ZIP byte mismatch')
    return output.getvalue()

def build():
    terms = (root/'LICENSE.md').read_text('utf8').encode('utf8')
    if not terms.strip():
        raise SystemExit('LICENSE.md is empty')
    sources = sorted(root.glob('a*.js'))
    code = '\n'.join(file.read_text('utf8') for file in sources)
    package = None
    for alphabet in [None,54,52,48,45,42]:
        script = compact(code,alphabet)
        groups = group_script(script)
        candidate = b''.join(groups)
        archive = package_html(candidate,deflate(groups))
        if package is None or len(archive) < len(package):
            body, data, package = script, candidate, archive
    print('JS',len(code),'Compact',len(body),'Game-only ZIP (bytes)',len(package),'Available',13312-len(package))
    if '--report' in sys.argv:
        for file in sources:
            print(file.name,len(zlib.compress(compact(file.read_text('utf8')).encode(),9)))
    if len(package)>13312 and '--preview' not in sys.argv:
        raise SystemExit('13 KiB exceeded')
    (root/'index.html').write_bytes(data)
    if len(package)<=13312:
        release = licensed_archive(package,data,terms)
        (root/'magic-circle-unicorn-with-license.zip').write_bytes(release)
        print('ZIP with MIT License (bytes)',len(release))

if __name__ == '__main__':
    build()

