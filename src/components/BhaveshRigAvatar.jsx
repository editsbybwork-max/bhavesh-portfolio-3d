export default function BhaveshRigAvatar({ mode = 'hello' }) {
  const isLaptopVisible =
    mode === 'working' || mode === 'editing' || mode === 'sleeping';
  const isSleeping = mode === 'sleeping';

  return (
    <div className={`rig-avatar-stage rig-mode-${mode}`}>
      <svg
        viewBox="-35 0 490 440"
        className="rig-svg"
        role="img"
        aria-label="Bhavesh animated 3D character"
      >
        <defs>
          <radialGradient id="skin3d" cx="46%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#f4f4f6" />
            <stop offset="55%" stopColor="#c8cbd2" />
            <stop offset="100%" stopColor="#6c707a" />
          </radialGradient>

          <linearGradient id="skinShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8a8f9b" />
            <stop offset="100%" stopColor="#4c5059" />
          </linearGradient>

          <linearGradient id="hair3d" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#3c4049" />
            <stop offset="45%" stopColor="#17191f" />
            <stop offset="100%" stopColor="#08090c" />
          </linearGradient>

          <linearGradient id="hoodie3d" x1="0.25" y1="0" x2="0.75" y2="1">
            <stop offset="0%" stopColor="#f0f1f4" />
            <stop offset="52%" stopColor="#c2c5cd" />
            <stop offset="100%" stopColor="#6d717c" />
          </linearGradient>

          <linearGradient id="armShade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e4e6eb" />
            <stop offset="100%" stopColor="#777b86" />
          </linearGradient>

          <linearGradient id="laptopBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#454954" />
            <stop offset="50%" stopColor="#23262e" />
            <stop offset="100%" stopColor="#101217" />
          </linearGradient>

          <linearGradient id="laptopDeck" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2d3038" />
            <stop offset="50%" stopColor="#6b707d" />
            <stop offset="100%" stopColor="#282b33" />
          </linearGradient>

          <radialGradient id="screenGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          <filter id="softDrop" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow
              dx="0"
              dy="14"
              stdDeviation="10"
              floodColor="#000000"
              floodOpacity="0.52"
            />
          </filter>
        </defs>

        {isLaptopVisible && !isSleeping && (
          <ellipse
            cx="210"
            cy="245"
            rx="145"
            ry="112"
            fill="url(#screenGlow)"
            className="rig-screen-glow"
          />
        )}

        {/* ============================================================
            LEFT ARM & HAND BONE (seamless rounded shoulder joint)
            ============================================================ */}
        <g className="rig-left-arm">
          <circle cx="138" cy="272" r="20" fill="url(#armShade)" />
          <path
            d="M 122 268 C 96 296, 92 338, 114 366 L 146 360 C 134 336, 138 302, 150 278 Z"
            fill="url(#armShade)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1.2"
          />
          <g className="rig-left-hand">
            <circle
              cx="130"
              cy="366"
              r="14"
              fill="url(#skin3d)"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1.2"
            />
          </g>
        </g>

        {/* ============================================================
            RIGHT ARM & HAND BONE (seamless rounded shoulder joint)
            ============================================================ */}
        <g className="rig-right-arm">
          <circle cx="282" cy="272" r="20" fill="url(#armShade)" />
          <path
            d="M 298 268 C 324 296, 328 338, 306 366 L 274 360 C 286 336, 282 302, 270 278 Z"
            fill="url(#armShade)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1.2"
          />
          <g className="rig-right-hand">
            <circle
              cx="290"
              cy="366"
              r="14"
              fill="url(#skin3d)"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1.2"
            />
            {mode === 'hello' && (
              <g className="rig-wave-fingers">
                <line x1="281" y1="378" x2="276" y2="392" stroke="url(#skin3d)" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="288" y1="380" x2="287" y2="395" stroke="url(#skin3d)" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="296" y1="379" x2="298" y2="394" stroke="url(#skin3d)" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="302" y1="374" x2="309" y2="386" stroke="url(#skin3d)" strokeWidth="5" strokeLinecap="round" />
              </g>
            )}
          </g>
        </g>

        {/* ============================================================
            UPPER BODY + HEAD RIG (drawn above shoulder seams!)
            ============================================================ */}
        <g className="rig-torso" filter="url(#softDrop)">
          <path
            d="M 118 402 C 118 312, 134 256, 175 248 L 245 248 C 286 256, 302 312, 302 402 Z"
            fill="url(#hoodie3d)"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="1.5"
          />

          <path
            d="M 174 249 Q 210 278 246 249"
            fill="none"
            stroke="#5b5f69"
            strokeWidth="7"
            strokeLinecap="round"
          />

          <rect
            x="178"
            y="292"
            width="64"
            height="48"
            rx="8"
            fill="rgba(20,22,28,0.12)"
            stroke="rgba(20,22,28,0.28)"
            strokeWidth="1.5"
          />
          <line
            x1="190"
            y1="308"
            x2="230"
            y2="308"
            stroke="rgba(20,22,28,0.35)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="190"
            y1="319"
            x2="222"
            y2="319"
            stroke="rgba(20,22,28,0.25)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <path
            d="M 188 212 L 188 256 Q 210 268 232 256 L 232 212 Z"
            fill="url(#skinShadow)"
          />

          <g className="rig-head">
            <ellipse cx="156" cy="166" rx="10" ry="16" fill="url(#skinShadow)" />
            <ellipse cx="264" cy="166" rx="10" ry="16" fill="url(#skinShadow)" />

            <path
              d="M 159 144 C 159 102, 261 102, 261 144 C 261 194, 240 226, 210 226 C 180 226, 159 194, 159 144 Z"
              fill="url(#skin3d)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.2"
            />

            <path
              d="M 154 156 C 148 118, 165 76, 212 76 C 258 76, 274 114, 266 156 C 261 132, 250 118, 232 114 C 206 108, 180 120, 162 132 Z"
              fill="url(#hair3d)"
            />
            <path
              d="M 176 92 Q 212 80 248 96"
              fill="none"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <path
              d="M 175 142 Q 187 137 198 142"
              fill="none"
              stroke="#14161c"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M 222 142 Q 233 137 245 142"
              fill="none"
              stroke="#14161c"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {isSleeping ? (
              <g>
                <path
                  d="M 177 159 Q 187 166 197 159"
                  fill="none"
                  stroke="#14161c"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M 223 159 Q 233 166 243 159"
                  fill="none"
                  stroke="#14161c"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g className="rig-eyes">
                <ellipse cx="187" cy="158" rx="6.5" ry="7" fill="#111318" />
                <ellipse cx="233" cy="158" rx="6.5" ry="7" fill="#111318" />
                <circle cx="189" cy="155.5" r="2.2" fill="#ffffff" />
                <circle cx="235" cy="155.5" r="2.2" fill="#ffffff" />
              </g>
            )}

            <g className="rig-glasses">
              <rect
                x="167"
                y="145"
                width="38"
                height="27"
                rx="7"
                fill="rgba(255,255,255,0.12)"
                stroke="#0f1116"
                strokeWidth="4.2"
              />
              <rect
                x="215"
                y="145"
                width="38"
                height="27"
                rx="7"
                fill="rgba(255,255,255,0.12)"
                stroke="#0f1116"
                strokeWidth="4.2"
              />
              <path
                d="M 205 155 Q 210 152 215 155"
                fill="none"
                stroke="#0f1116"
                strokeWidth="4"
              />
              <line
                x1="158"
                y1="154"
                x2="167"
                y2="154"
                stroke="#0f1116"
                strokeWidth="3.5"
              />
              <line
                x1="253"
                y1="154"
                x2="262"
                y2="154"
                stroke="#0f1116"
                strokeWidth="3.5"
              />
              <line
                x1="173"
                y1="151"
                x2="181"
                y2="166"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="221"
                y1="151"
                x2="229"
                y2="166"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>

            <path
              d="M 210 162 L 207 180 Q 210 183 214 180"
              fill="none"
              stroke="rgba(40,42,48,0.45)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {mode === 'hello' || mode === 'welcome' ? (
              <path
                d="M 194 194 Q 210 207 226 194"
                fill="#ffffff"
                stroke="#1c1e24"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            ) : isSleeping ? (
              <ellipse cx="210" cy="197" rx="5.5" ry="4" fill="#2c2f37" />
            ) : (
              <path
                d="M 198 196 Q 210 201 222 195"
                fill="none"
                stroke="#1c1e24"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            )}
          </g>
        </g>

        {/* ============================================================
            FOREGROUND 3D MACBOOK LAPTOP DESK (Working / Editing / Sleeping)
            ============================================================ */}
        <g
          className={`rig-laptop-prop ${isLaptopVisible ? 'visible' : ''}`}
          filter="url(#softDrop)"
        >
          <rect
            x="66"
            y="404"
            width="288"
            height="10"
            rx="5"
            fill="rgba(255,255,255,0.14)"
          />

          <rect
            x="118"
            y="308"
            width="184"
            height="96"
            rx="14"
            fill="url(#laptopBody)"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="2"
          />

          <circle
            cx="210"
            cy="355"
            r="14"
            fill="none"
            stroke={isSleeping ? 'rgba(255,255,255,0.35)' : '#ffffff'}
            strokeWidth="2.5"
            className={isSleeping ? 'rig-sleep-pulse' : ''}
          />
          <polygon
            points="206,348 218,355 206,362"
            fill={isSleeping ? 'rgba(255,255,255,0.35)' : '#ffffff'}
          />

          <path
            d="M 94 402 L 326 402 L 338 414 L 82 414 Z"
            fill="url(#laptopDeck)"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}
