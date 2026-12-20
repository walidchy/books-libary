export function Story() {
  return (
    <svg viewBox="0 0 500 356" className="story" aria-hidden="true">
      <defs>
        <linearGradient id="dusk" x2="0" y2="1">
          <stop stopColor="#173e44" /><stop offset="1" stopColor="#5f9986" />
        </linearGradient>
        <clipPath id="window"><path d="M65 262V175a185 169 0 0 1 370 0v87Z" /></clipPath>
      </defs>
      <g clipPath="url(#window)">
        <path fill="url(#dusk)" d="M60 0H440V279H60Z" />
        <circle cx="296" cy="125" r="61" fill="#ffca78" />
        <g className="mist" fill="#fffbe0" opacity=".75">
          <path d="M80 104h88q-5-10-24-9q-16-24-36 0q-17 0-28 9" />
          <path d="M298 116h98q-6-10-24-9q-18-24-37 0q-21 0-37 9" />
        </g>
        <g className="flock" fill="none" stroke="#103934" strokeWidth="3" strokeLinecap="round">
          <path d="M249 108q9 0 12 6q3-8 11-10M279 93q6 0 9 4q2-6 9-7M299 121q6 0 9 4q2-6 9-7" />
        </g>
        <path fill="#afc5a1" d="M60 175 156 109 228 175 271 146 304 162 381 101 450 177V277H60Z" />
        <path fill="#588c79" d="M60 124Q107 135 238 210Q349 145 450 143V270H60Z" />
        <path fill="#2d665e" d="M60 161Q211 195 274 229Q350 176 450 161V268H60Z" />
        <path fill="#fce0a9" d="M247 206Q340 208 271 220T310 253L207 247Q179 232 256 219T247 206" />
        {Array.from({ length: 23 }, (_, i) => {
          const x = 70 + i * 16;
          const y = 236 - Math.abs(250 - x) * .21;
          return Math.abs(x - 250) < 65 ? null : (
            <path key={x} transform={`translate(${x} ${y}) scale(${.6 + i % 4 * .19})`}
              fill="#164640" d="M0 -55 -13 -20H-8L-18 1H18L8 -20H13Z" />
          );
        })}
      </g>
      <g fill="#ffebbd">
        {[[153,71],[212,34],[176,99],[238,87],[364,70],[198,64]].map(([x,y]) =>
          <path key={x} transform={`translate(${x} ${y})`} d="M0 -6 1 -1 5 0 1 1 0 6 -1 1 -5 0 -1 -1Z" />)}
      </g>
      <ellipse cx="250" cy="315" rx="201" ry="14" fill="#133b34" opacity=".12" />
      <path d="M58 247 21 298Q106 279 232 318Q250 336 268 318Q386 280 479 298L441 247" fill="#163f3c" />
      <path d="M76 229 36 289Q133 272 250 314Q367 272 464 289L424 229" fill="#dfaf71" />
      <path d="M250 259Q159 203 90 219L44 282Q119 262 250 309Q381 262 456 282L410 219Q341 203 250 259" fill="#fff6dc" stroke="#ad8556" strokeWidth="2" />
      <path d="M250 259Q174 204 105 199L61 264Q145 248 250 309" fill="#ffe6b7" />
      <path d="M250 259Q326 204 395 199L439 264Q355 248 250 309" fill="#fff9e9" />
      <path d="M342 264 369 321 380 309 395 316 364 259Z" fill="#c75d38" />
    </svg>
  );
}
