// Decorative scenery for the Ground experiments. The particles use the existing canvas.

export function MorningHaze() {
  return (
    <div className="winter-landscape alpenglow morning-haze" aria-hidden="true">
      <i className="winter-sun" />
      <svg viewBox="0 0 1600 560" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hazy-ridge" x2="0" y2="1">
            <stop stopColor="#72a7c8" stopOpacity=".47" />
            <stop offset=".55" stopColor="#bddded" stopOpacity=".36" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path fill="url(#hazy-ridge)" d="M0 284Q118 299 167 275T277 259C418 297 453 319 587 311S699 257 810 260Q883 261 957 243C1019 230 1098 214 1132 183Q1154 165 1176 167C1216 166 1247 204 1304 216S1429 268 1487 257L1600 236V560H0Z" />
        <path fill="url(#hazy-ridge)" d="M0 308C119 265 201 325 337 329S509 378 652 343C777 310 855 334 941 306S1064 302 1147 289C1243 274 1277 237 1337 242S1438 283 1600 214V560H0Z" />
      </svg>
    </div>
  );
}

function Firs() {
  return (
    <defs>
      <path id="fir" d="M-1 0v-9l-18 3 5-5-9 2 10-10-5 2 6-8-11 3 7-6-3 1 10-11-8 2 4-5-6 2 10-12-6 1 8-10-6 1 8-12-5 2 6-12-2 1 4-11L0-104l3 15 4 10-3-1 6 11-5-2 8 14-6-3 10 13-6-2 8 10-5-2 4 6-9-3 9 10-2-1 7 7-11-3 9 11-5-2 9 9-9-3 5 5-19-4V0z" />
      <g id="frosted-fir">
        <use href="#fir" />
        <path fill="#f8fcff" opacity=".88" d="M0-104l3 15 4 10-4-2-3-8-4 10-2-1 4-11zm-1 21-2 12 5-4 6 5-3 1-4-2-10 7 4-7-5 2zm-2 18-1 9 6-4-3 6-14 4 8-10-6 1zm7 3 12 15-9-4-4-6 5 4zm-9 13-2 9-10 4 4-5-6 2 10-11-3 6zm9 5 13 8-8-2 9 10-7-3 3 4-10-6-2-4 6 3zm-10 8-3 9 7-2-4 5-17 2 7-6-3 1 10-11-4 8zm-1 16-3 8 8-3-5 5-12 4 5-5-9 2 10-10-5 2 6-8-3 9zm13-4 15 10-5-2 9 9-12-4-2-4-6-2 5-1z" />
      </g>
    </defs>
  );
}

function Grove({ trees, color, frosted = false }: {
  trees: number[][];
  color: string;
  frosted?: boolean;
}) {
  return (
    <g fill={color}>
      {trees.map(([x, y, height], i) => (
        <use key={i} href={frosted ? "#frosted-fir" : "#fir"} transform={`translate(${x} ${y}) scale(${height / 100})`} />
      ))}
    </g>
  );
}

// Stagger the distant treelines without moving them when the variant is reloaded.
function Treeline({ color, size, slope }: { color: string; size: number; slope: (x: number) => number }) {
  const trees = Array.from({ length: 165 }, (_, i) => {
    const x = i * 10 - 20;
    const h = size * (0.38 + ((i * 73) % 97) / 144 + 0.15 * Math.sin(i * 0.28));
    return [x, Math.round(slope(x)), Math.round(h)];
  });
  return (
    <g>
      <path fill={color} d={`M-20 700 ${trees.map(([x, y]) => `L${x} ${y - 6}`).join("")} V700Z`} />
      <Grove color={color} trees={trees} />
    </g>
  );
}

export function AlpineMorning() {
  return (
    <div className="winter-landscape alpenglow" aria-hidden="true">
      <i className="winter-sun" />
      <svg viewBox="0 0 1600 560" preserveAspectRatio="none">
        <Firs />
        <defs>
          <linearGradient id="far-snow" x2="0" y2="1">
            <stop stopColor="#fff3df"/><stop offset=".56" stopColor="#a2c6e3"/><stop offset="1" stopColor="#fff"/>
          </linearGradient>
          <linearGradient id="north-face" x2=".14" y2="1">
            <stop stopColor="#5487b6"/><stop offset=".66" stopColor="#a6c9e0"/><stop offset="1" stopColor="#f6faff"/>
          </linearGradient>
          <linearGradient id="sun-face" x2=".2" y2="1">
            <stop stopColor="#fff3d9"/><stop offset=".35" stopColor="#fffaf3"/><stop offset="1" stopColor="#c0deef"/>
          </linearGradient>
          <linearGradient id="valley" x2="0" y2="1">
            <stop stopColor="#f4fbff" stopOpacity="0"/><stop offset=".92" stopColor="#eef9ff"/>
          </linearGradient>
          <radialGradient id="sun-haze">
            <stop stopColor="#ffe8af"/><stop offset="1" stopColor="#ffe7d1" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <g fill="#fffcf4" opacity=".64">
          <path d="M665 174q80-5 111-11l28 3 50-6q44 4 106 0l56 5-119 4-43 6zM902 87l81-6 81 3-65 1-20 3z"/>
          <path d="M1200 63q49-1 133-13l46 1 62-3 114 5-140 5-19 4zM1387 88l122-7 118 3-67 5z"/>
        </g>
        <path fill="url(#far-snow)" d="M0 294l71-52 33 16 56-35 15 6 30-19 30 29 55 17 19-8 50 56 45 7 64-42 14 10 18-15 59 35 83-15 34-20 27 6 82-56 23 10 26-16 22 3 34-26 21 12 37-29 25 26 11-3 78 46 34 28 81-22 119-29 125-7 103-68 28 11 56-51 124 73v381H0z"/>
        <path fill="#99bad8" opacity=".7" d="M0 294l71-52-37 69 126-88-18 44 47-28-38 47 65-22 92 83zm659 24 126-104-23 51 32-10-33 35 129-105-18 39 21-9 55-47-5 30 77 105z"/>
        <path fill="url(#sun-face)" d="M377 436l197-95 47-3 142-61 32 2 69-41 33 4 62-37 29 7 62-69 25-15 23 7 25-19 29-3 62-67 19 21 20 7 32 50 26 15 38 70 15 4 44 40 42-20 31-30 119-16 44 10v299H350z"/>
        <path fill="url(#north-face)" d="M610 381l145-79 27-2 57-31-42 43 87-35 75-72-21 49 17-7-46 50 82-51-40 62 72-45 36-69 16-66 1 29 12 38 20 13 23 38-25-124 17-6 29-3 62-67-12 45 14 20-1 32 43 36-29-52 21 15-36-64 27-4 34 50 26 15 38 70 15 4 49 47 40-29 28-28 119-16 64 20v274H620z"/>
        <path fill="#739fc5" d="M1214 46l19 21 20 7 32 50 26 15 38 70-18-7 32 41-47-26-43-64-32-30-16-36-3 14-20-10zM1123 116l29-3-12 27 21 22 1 19-27-23 23 40 6 37-23-34zm-48 12 5 28 42 50 27 67-36-28 6 26-48-75-13 8z"/>
        <path fill="#f8fbfc" d="M783 348l187-98-18 19 45-29-24 31 49-39-36 51 23-18-30 37 54-25-91 62 36-43-32 28 4-17-51 31 45-44zm335-216 15 62 51 43-17-41 42 68 43 42-35-44 8-6 36 30-47-76-15-36-22-29 24 18-9-21-17-16 32-49-55 66-28 3zm96-86 37 28 36 52 20 14 14 36-38-45-14-2-24-44-14-10zm57 119 58 70-13-6 20 38-39-50 4 18-28-38 21 16z"/>
        <path fill="#6895b9" d="M819 382l205-75 40-29 22 5 77-44 37 22 52-18 72 42 71-44 30-3 26-36 18-7 35-34 37 11 59-33v282L700 458z"/>
        <path fill="#e3f2fa" d="M826 380l199-75 39-27 20 3 79-42-56 49-44 35 17-21-38 16-18 24-107 29zm470-74 99-65 30-3 26-36 18-7 35-34 37 11 59-33v28l-35 12-33 41-25-23-17 27-61 33 27-35-66 53 9-17z"/>
        <ellipse cx="929" cy="198" rx="362" ry="197" fill="url(#sun-haze)" opacity=".68" />
        <path fill="url(#valley)" d="M0 231H1600V421H0z"/>
        <Treeline color="#95b8d0" size={35} slope={x => 369 + Math.sin(x / 158) * 32 - Math.max(x - 1040, 0) * .14} />
        <path fill="url(#valley)" d="M0 301H1600V448H0z"/>
        <Treeline color="#5486a3" size={57} slope={x => 427 - Math.abs(800 - x) * .12 + Math.cos(x / 83) * 12} />
        <path fill="#d8eaf9" d="M0 339c189 18 479 91 868 67 352-21 535-72 732-61v215H0z"/>
        <Grove color="#396987" frosted trees={[
          [35, 385, 134], [72, 383, 77], [125, 404, 105], [174, 408, 71], [259, 416, 91], [283, 420, 58],
          [611, 449, 42], [627, 449, 62], [652, 452, 51], [1082, 421, 80], [1116, 425, 102],
          [1164, 418, 60], [1329, 399, 124], [1372, 403, 97], [1412, 407, 174], [1455, 402, 118],
          [1521, 393, 158], [1558, 385, 92], [1590, 391, 220],
        ]} />
        <path fill="#f8fbff" d="M0 367c251-2 431 93 726 83 349-13 521-71 874-80v190H0z"/>
        <path fill="#d5e9f7" d="M419 437c345 50 707-70 968-52-353 3-460 149-968 52"/>
        <Grove color="#234e69" frosted trees={[
          [927, 463, 64], [950, 458, 92], [1197, 446, 93], [1258, 442, 210], [1305, 448, 151],
          [1347, 450, 86], [1451, 458, 95], [1489, 434, 149], [1580, 425, 246],
        ]} />
        <path fill="#f3faff" d="M0 423c317-11 576 72 878 47 251-21 454-77 722-47v137H0z"/>
        <path fill="#e2f0fc" d="M929 469q235-21 346-64l-15 22-33 4 78 2-99 3 55 6q-78-3-332 27"/>
      </svg>
    </div>
  );
}

export function Aurora() {
  return (
    <div aria-hidden="true" className="winter-landscape polar-night">
      <svg className="polar-sky" viewBox="0 0 1600 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ribbon" x2=".08" y2="1">
            <stop stopColor="#4a91f4" stopOpacity="0"/><stop offset=".36" stopColor="#5f90fa" stopOpacity=".14"/>
            <stop offset=".75" stopColor="#5ce2eb" stopOpacity=".55"/><stop offset=".98" stopColor="#77ffc7"/>
          </linearGradient>
          <linearGradient id="veil" x2="1" y2=".08">
            <stop stopColor="#ac88f7"/><stop offset=".45" stopColor="#46bfc8" stopOpacity="0"/>
            <stop offset=".73" stopColor="#8fa6ff"/><stop offset="1" stopColor="#64ffe3"/>
          </linearGradient>
          <filter id="bloom" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id="soften" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <path id="rays" d="M-120-100H1770L1730 212C1380 585 1240 214 1107 237C949 257 836 230 708 317C365 456 436 595 143 443Q-32 365-120 531Z" />
          <clipPath id="curtain-edge"><use href="#rays"/></clipPath>
        </defs>
        <g>
          <use href="#rays" fill="url(#ribbon)" opacity=".75" filter="url(#bloom)" />
          <use href="#rays" fill="url(#ribbon)" opacity=".56" filter="url(#soften)" />
          <path d="M-90 289Q30 202 311 408C652 645 469 175 1142 334S1408 78 1710 126" fill="none" stroke="url(#veil)" strokeWidth="48" filter="url(#bloom)" />
          <g clipPath="url(#curtain-edge)">
            <path d="M-120 539C128 173 219 795 472 380S1269 480 1724 199" fill="none" stroke="url(#veil)" strokeWidth="12" filter="url(#soften)" />
            <g filter="url(#soften)" opacity=".44">
              {Array.from({ length: 72 }, (_, i) => (
                <path key={i} d={`M${i * 26 - 89} ${25 + i * 29 % 171}l-56 441`} stroke="url(#ribbon)" strokeWidth={2 + i * 17 % 12}/>
              ))}
            </g>
          </g>
        </g>
      </svg>
      <svg className="polar-lake" viewBox="0 0 1600 340" preserveAspectRatio="none">
        <Firs />
        <defs>
          <linearGradient id="ice" x2="0" y2="1">
            <stop stopColor="#75b5d7"/><stop offset="1" stopColor="#153051"/>
          </linearGradient>
          <radialGradient id="glimmer">
            <stop stopColor="#8bf9da" stopOpacity=".62"/><stop offset="1" stopColor="#5098d8" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <path fill="#629aba" d="M0 109l210-53 74 49 29-11 71 59 72 14 34-23 21 14 24-4 90 49 97-15 60-24 50 16 51-7 54 14 17-15 23 12 66-41 61 9 166-77 42-4 35-25 161 26 103-9v268H0z"/>
        <path fill="#bce4f6" d="M0 109l210-53 74 49 29-11 71 59 72 14-88-9-56-45 9 29-47-27-21 4-48-28 9-17-32 32L0 128zm776 64 56 7 51-7 54 14 17-15 23 12 66-41 61 9 166-77 42-4 35-25 161 26 103-9-199 35-37-18-18 43-7-27-76 55 11-36-141 58-38-10-91 41z"/>
        <Treeline color="#285274" size={28} slope={x => 225 - Math.abs(792 - x) * .12 + Math.cos(x / 47) * 8} />
        <path fill="url(#ice)" d="M0 212H1600V340H0z"/>
        <ellipse cx="725" cy="219" rx="472" ry="112" fill="url(#glimmer)" />
        <path fill="#d3fdff" opacity=".54" d="M350 214h800l-377 6zm0 10 352 2-106 2zm496 8 181-1-36 3zm-274 19 191-4-64 5zm-164 23 206-4-67 5zm471 9 267-2-100 5z"/>
        <path fill="#afcce4" d="M0 195l735 33-393 22 183 22-525 65zm1600 4-633 24 290 19-226 32 569 59z"/>
        <Treeline color="#112e4d" size={80} slope={x => 411 - Math.abs(800 - x) * .27 + Math.sin(x / 46) * 14} />
        <path fill="#6384ab" d="M0 228c224 16 286 48 477 75l-185 29 218 8H0zm1600-22c-173 7-297 64-586 102l195 9-156 23h547z"/>
        <Grove color="#0c2241" trees={[
          [26, 295, 280], [104, 262, 157], [139, 273, 226], [204, 278, 140], [245, 298, 198], [304, 321, 139],
          [373, 303, 71], [1316, 306, 128], [1375, 270, 195], [1436, 281, 152], [1504, 254, 123], [1560, 277, 264],
        ]} />
        <path fill="#0c2241" d="M0 240q248 36 489 100H0zm1600-4-262 33-322 71h584z"/>
      </svg>
    </div>
  );
}

export function Cabin() {
  return (
    <div className="winter-landscape cabin-valley" aria-hidden="true">
      <i className="winter-sun" />
      <svg viewBox="0 0 1600 650" preserveAspectRatio="none">
        <Firs />
        <defs>
          <radialGradient id="firelight">
            <stop stopColor="#ffcd6e" stopOpacity=".65"/><stop offset="1" stopColor="#ffa04a" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="cabin-snow" x2=".2" y2="1">
            <stop stopColor="#fff4e8"/><stop offset=".7" stopColor="#cfdbf4"/><stop offset="1" stopColor="#e5edff"/>
          </linearGradient>
          <linearGradient id="timber" x2="0" y2="1">
            <stop stopColor="#402c49"/><stop offset=".8" stopColor="#a8543d"/><stop offset="1" stopColor="#653043"/>
          </linearGradient>
          <g id="window-light">
            <rect width="31" height="39" rx="2" fill="#ffcb5b" stroke="#48253c" strokeWidth="5"/>
            <path fill="none" stroke="#fff7b1" strokeWidth="3" d="M2 36V2h27v34"/>
            <path stroke="#803732" strokeWidth="2.8" d="M0 17h31M15 0v39"/>
            <path stroke="#fff6ef" strokeWidth="5" strokeLinecap="round" d="M-4 40h39"/>
            <circle cx="16" cy="20" r="47" fill="url(#firelight)"/>
          </g>
        </defs>
        <path fill="#ffd9c7" d="M0 212Q212 100 392 186C712 371 821 127 1074 239Q1267 321 1600 84V525H0z"/>
        <path fill="#cea6c0" d="M0 240Q379 112 579 236C833 351 1021 162 1123 204Q1297 282 1600 120V489H0z"/>
        <path fill="#a88eac" d="M0 186Q279 118 555 222C853 360 916 305 1087 288Q1301 252 1600 148V485H0z"/>
        <Treeline color="#89749b" size={45} slope={x => 305 + Math.sin(x / 135) * 31} />
        <Treeline color="#5a547c" size={88} slope={x => 387 + Math.sin(x / 126) * 26 - Math.max(0, x-1110) * .26} />
        <Grove color="#413e61" frosted trees={[
          [718, 414, 174], [787, 430, 273], [854, 455, 191], [905, 412, 215], [974, 441, 145],
          [1262, 374, 141], [1324, 401, 175], [1410, 425, 328], [1500, 412, 214], [1585, 389, 328],
        ]} />
        <path fill="url(#cabin-snow)" d="M0 372C574 300 739 488 1013 425Q1380 345 1600 363V650H0z"/>
        <path fill="#b1b8db" d="M1313 435l212-39-104 32 179-16v52l-245-1zM841 461q348-57 500-24l-365 40z"/>
        <g transform="scale(1 .71)" fill="#fff3e6" opacity=".66">
          <path d="M1135 251c41-28-47-38-23-77 32-52-63-22-72-73-6-35 33-29-21-74 101 39-12 72 85 102 70 21-13 47 26 76 25 17 21 36 5 46"/>
        </g>
        <path fill="#462940" d="M932 327h320v116l-189 17-131-18z"/>
        <path fill="url(#timber)" d="M932 338l71-88 78 96v114l-149-15z"/>
        <path fill="#723b3c" d="M1093 360l149-16v87l-149 15z"/>
        <path d="M927 370l152 12m-152 3 153 12m-153 4 153 12m-153 3 153 12m-153 3 153 12m12-63 149-15m-149 30 149-15m-149 30 149-15m-149 30 149-15" fill="none" stroke="#4b2033" strokeWidth="3" opacity=".6"/>
        <path fill="#321f39" d="M894 355l110-124 176 4 113 106-202 21-88-89-85 96z"/>
        <path fill="#a49fc4" d="M897 351l101-130 189 3 105 112-195 20-96-95-89 95z"/>
        <path fill="#fff5ed" d="M883 348q-5-7 14-29l90-102q8-11 22-10l173 5q9 1 17 9l99 99q10 13-7 17l-186 16q-9 2-16-6l-86-93-94 98q-19 10-26-4z"/>
        <path fill="#ddd8e8" d="M990 220l162 8 110 94-151 10q-16-1-19-4z"/>
        <path fill="#482b44" d="M1109 181h40v66h-40z"/>
        <path fill="#a45f57" d="M1109 181h16v66h-16z"/>
        <path d="M1105 178h48" stroke="#fff6ee" strokeLinecap="round" strokeWidth="11"/>
        <path fill="#fff7ed" d="M1100 247q16-9 28-4l17-2 24 10z"/>
        <use href="#window-light" x="945" y="375"/>
        <use href="#window-light" x="1035" y="382"/>
        <use href="#window-light" x="1116" y="378"/>
        <use href="#window-light" x="1191" y="373"/>
        <use href="#window-light" transform="translate(991 305) scale(.85)"/>
        <path fill="#492941" d="M985 446v-73l41 3v75z"/>
        <path fill="#ffa858" d="M989 445v-67l33 2v69z"/>
        <path fill="#773536" d="M990 446l4-67 22 7v64z"/>
        <circle cx="1010" cy="416" r="2" fill="#ffe3a4"/>
        <path fill="#fff5ee" d="M895 444q32-16 76-4l49 6q77 15 140-2 81-23 142-5l-162 22-177-4z"/>
        <ellipse cx="1018" cy="450" rx="122" ry="22" fill="url(#firelight)" />
        <path fill="#fff9f4" d="M0 475C301 378 734 530 1123 489Q1462 436 1600 454V650H0z"/>
        <path fill="url(#cabin-snow)" d="M0 499C425 396 989 564 1220 503Q1492 436 1600 503V650H0z"/>
        <Grove color="#383853" frosted trees={[[42, 540, 378], [740, 494, 155], [825, 518, 253], [887, 492, 133], [1291, 491, 203], [1364, 512, 341], [1473, 504, 195], [1554, 515, 301]]}/>
        <path fill="#e5edff" d="M0 531Q336 421 846 532Q1311 528 1600 471V650H0z"/>
        <path d="M1007 464q-33 30 41 41c261 39-144 37-117 160" stroke="#a5abcd" fill="none" strokeWidth="10" strokeLinecap="round" strokeDasharray="4 22" opacity=".7" />
        <path d="M1020 470q-21 14 36 25c300 48-128 61-101 173" stroke="#adb6d5" fill="none" strokeWidth="10" strokeLinecap="round" strokeDasharray="4 22" strokeDashoffset="10"/>
      </svg>
    </div>
  );
}
