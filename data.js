var ICONS = {
  /* --- 动物 --- */
  duck:'<ellipse cx="46" cy="68" rx="28" ry="17"/><circle cx="66" cy="40" r="15"/><path d="M81 37 l14 5 l-14 6 z" fill="#000" stroke="none"/><circle cx="70" cy="35" r="2.4" fill="#000" stroke="none"/><path d="M24 62 q-10 -2 -12 -10 q1 11 6 15"/><path d="M38 66 q9 -5 17 0"/>',
  cat:'<circle cx="50" cy="56" r="25"/><path d="M30 40 L26 12 L48 28"/><path d="M70 40 L74 12 L52 28"/><circle cx="40" cy="52" r="2.6" fill="#000" stroke="none"/><circle cx="60" cy="52" r="2.6" fill="#000" stroke="none"/><path d="M50 60 l-4 -4 h8 z" fill="#000" stroke="none"/><path d="M50 62 v4"/><path d="M28 62 h-12 M28 69 l-11 5 M72 62 h12 M72 69 l11 5"/>',
  dog:'<circle cx="50" cy="50" r="26"/><path d="M26 32 q-12 2 -8 22 q3 10 10 5"/><path d="M74 32 q12 2 8 22 q-3 10 -10 5"/><ellipse cx="50" cy="66" rx="13" ry="10"/><circle cx="50" cy="59" r="3.6" fill="#000" stroke="none"/><path d="M50 63 v4 M50 67 q-5 5 -9 1 M50 67 q5 5 9 1"/><circle cx="40" cy="44" r="2.6" fill="#000" stroke="none"/><circle cx="60" cy="44" r="2.6" fill="#000" stroke="none"/>',
  chick:'<circle cx="50" cy="50" r="24"/><path d="M50 26 q3 -12 10 -5"/><path d="M74 49 l14 6 l-14 6 z" fill="#000" stroke="none"/><circle cx="42" cy="44" r="2.6" fill="#000" stroke="none"/><circle cx="60" cy="44" r="2.6" fill="#000" stroke="none"/><path d="M34 62 q8 8 16 3"/><path d="M44 74 v8 M56 74 v8"/>',
  sheep:'<circle cx="28" cy="52" r="13"/><circle cx="50" cy="42" r="17"/><circle cx="72" cy="52" r="13"/><path d="M16 54 q-2 24 34 24 q36 0 34 -24"/><ellipse cx="50" cy="66" rx="13" ry="12"/><path d="M36 58 q-9 -4 -13 2"/><path d="M64 58 q9 -4 13 2"/><circle cx="45" cy="63" r="2.4" fill="#000" stroke="none"/><circle cx="55" cy="63" r="2.4" fill="#000" stroke="none"/>',
  cow:'<ellipse cx="50" cy="52" rx="26" ry="24"/><path d="M33 30 q-11 -10 -1 -17"/><path d="M67 30 q11 -10 1 -17"/><path d="M24 42 q-12 -4 -14 6 q10 5 15 1"/><path d="M76 42 q12 -4 14 6 q-10 5 -15 1"/><ellipse cx="50" cy="67" rx="16" ry="12"/><circle cx="44" cy="66" r="2.4" fill="#000" stroke="none"/><circle cx="56" cy="66" r="2.4" fill="#000" stroke="none"/><circle cx="40" cy="46" r="2.6" fill="#000" stroke="none"/><circle cx="60" cy="46" r="2.6" fill="#000" stroke="none"/>',
  pig:'<circle cx="50" cy="52" r="25"/><path d="M28 33 l-7 -14 l17 6"/><path d="M72 33 l7 -14 l-17 6"/><ellipse cx="50" cy="64" rx="13" ry="10"/><circle cx="45" cy="64" r="2.4" fill="#000" stroke="none"/><circle cx="55" cy="64" r="2.4" fill="#000" stroke="none"/><circle cx="41" cy="44" r="2.6" fill="#000" stroke="none"/><circle cx="59" cy="44" r="2.6" fill="#000" stroke="none"/>',
  rabbit:'<circle cx="50" cy="60" r="22"/><ellipse cx="38" cy="24" rx="7" ry="18"/><ellipse cx="62" cy="24" rx="7" ry="18"/><circle cx="42" cy="56" r="2.6" fill="#000" stroke="none"/><circle cx="58" cy="56" r="2.6" fill="#000" stroke="none"/><path d="M50 63 l-4 -4 h8 z" fill="#000" stroke="none"/><path d="M50 67 v3"/>',
  horse:'<ellipse cx="50" cy="56" rx="22" ry="23"/><path d="M32 30 q4 -14 15 -7"/><path d="M68 30 q-4 -14 -15 -7"/><path d="M30 36 q6 -10 16 -4"/><ellipse cx="50" cy="72" rx="12" ry="9"/><circle cx="45" cy="72" r="2.2" fill="#000" stroke="none"/><circle cx="55" cy="72" r="2.2" fill="#000" stroke="none"/><circle cx="41" cy="47" r="2.6" fill="#000" stroke="none"/><circle cx="59" cy="47" r="2.6" fill="#000" stroke="none"/>',
  elephant:'<ellipse cx="50" cy="46" rx="24" ry="21"/><path d="M28 42 q-18 -3 -17 15 q1 18 15 24"/><path d="M72 42 q18 -3 17 15 q-1 18 -15 24"/><path d="M50 64 q-1 22 7 26 q8 4 10 -5"/><circle cx="41" cy="42" r="2.6" fill="#000" stroke="none"/><circle cx="59" cy="42" r="2.6" fill="#000" stroke="none"/>',
  monkey:'<circle cx="50" cy="54" r="22"/><circle cx="25" cy="50" r="9"/><circle cx="75" cy="50" r="9"/><ellipse cx="50" cy="61" rx="14" ry="12"/><circle cx="43" cy="49" r="2.6" fill="#000" stroke="none"/><circle cx="57" cy="49" r="2.6" fill="#000" stroke="none"/><path d="M45 62 q5 5 10 0"/>',
  frog:'<circle cx="33" cy="33" r="11"/><circle cx="67" cy="33" r="11"/><circle cx="33" cy="33" r="3.6" fill="#000" stroke="none"/><circle cx="67" cy="33" r="3.6" fill="#000" stroke="none"/><path d="M20 52 q0 -13 13 -13 h34 q13 0 13 13 q0 25 -30 25 q-30 0 -30 -25 z"/><path d="M38 58 q12 8 24 0"/>',

  /* --- 果蔬 --- */
  apple:'<path d="M50 30 c-15 -9 -31 1 -29 20 c2 18 12 28 29 26 c17 2 27 -8 29 -26 c2 -19 -14 -29 -29 -20 z"/><path d="M50 30 v-12"/><path d="M52 22 q12 -6 17 3 q-11 4 -17 -3"/>',
  banana:'<path d="M22 26 q2 44 46 48 q14 0 14 -9 q-34 -2 -46 -39 z"/><path d="M20 26 l8 -3"/>',
  orange:'<circle cx="50" cy="58" r="26"/><path d="M50 32 v-8"/><path d="M53 26 q11 -6 16 3 q-11 4 -16 -3"/><path d="M26 50 q24 8 48 0 M26 66 q24 -8 48 0"/>',
  grape:'<circle cx="42" cy="30" r="9"/><circle cx="58" cy="30" r="9"/><circle cx="34" cy="46" r="9"/><circle cx="50" cy="46" r="9"/><circle cx="66" cy="46" r="9"/><circle cx="42" cy="62" r="9"/><circle cx="58" cy="62" r="9"/><circle cx="50" cy="77" r="9"/><path d="M50 21 v-9"/><path d="M52 15 q11 -7 17 2 q-11 5 -17 -2"/>',
  watermelon:'<path d="M16 46 a34 34 0 0 0 68 0 z"/><path d="M25 46 a25 25 0 0 0 50 0"/><path d="M40 58 v6 M50 62 v6 M60 58 v6"/>',
  strawberry:'<path d="M50 32 c-16 0 -26 12 -22 27 c4 14 14 24 22 27 c8 -3 18 -13 22 -27 c4 -15 -6 -27 -22 -27 z"/><path d="M50 32 v-8"/><path d="M50 24 l-14 8 M50 24 l14 8"/><circle cx="42" cy="52" r="1.8" fill="#000" stroke="none"/><circle cx="58" cy="52" r="1.8" fill="#000" stroke="none"/><circle cx="50" cy="64" r="1.8" fill="#000" stroke="none"/><circle cx="34" cy="62" r="1.8" fill="#000" stroke="none"/><circle cx="66" cy="62" r="1.8" fill="#000" stroke="none"/>',
  pear:'<path d="M50 24 c-8 0 -10 10 -13 16 c-6 12 -11 18 -11 26 c0 12 11 18 24 18 c13 0 24 -6 24 -18 c0 -8 -5 -14 -11 -26 c-3 -6 -5 -16 -13 -16 z"/><path d="M50 24 v-8"/><path d="M52 18 q10 -6 15 2 q-10 4 -15 -2"/>',
  carrot:'<path d="M38 34 h24 l-12 52 z"/><path d="M50 34 v-16"/><path d="M50 26 l-9 -10 M50 26 l9 -10"/><path d="M42 48 h6 M56 48 h-4 M44 62 h6"/>',
  tomato:'<circle cx="50" cy="58" r="25"/><path d="M50 33 q-10 -7 -17 -3 M50 33 q10 -7 17 -3 M50 33 q-4 -10 1 -14"/>',
  cucumber:'<path d="M28 74 q-6 -12 8 -22 q16 -12 32 -20 q10 2 6 12 q-6 14 -20 22 q-14 10 -26 8 z"/><path d="M40 62 l4 4 M50 54 l4 4 M60 46 l4 4"/>',
  cabbage:'<circle cx="50" cy="56" r="27"/><path d="M50 29 v54"/><path d="M23 56 q27 -16 54 0"/><path d="M28 40 q22 9 44 0"/>',
  corn:'<path d="M50 14 c11 0 15 11 15 25 v18 c0 11 -6 17 -15 17 c-9 0 -15 -6 -15 -17 v-18 c0 -14 4 -25 15 -25 z"/><path d="M38 34 v34 M50 26 v42 M62 34 v34 M36 45 h28 M36 58 h28"/><path d="M35 46 q-15 5 -17 20 q13 -2 17 -10"/><path d="M65 46 q15 5 17 20 q-13 -2 -17 -10"/>',

  /* --- 美食 --- */
  bread:'<path d="M20 52 q0 -28 30 -28 q30 0 30 28 q0 13 -9 13 h-42 q-9 0 -9 -13 z"/><path d="M20 55 h60"/><path d="M34 36 l-4 10 M50 32 l-4 10 M66 36 l-4 10"/>',
  cake:'<path d="M22 76 h56 v-26 q0 -8 -8 -8 h-40 q-8 0 -8 8 z"/><path d="M22 58 h56"/><path d="M50 42 v-16"/><path d="M50 26 q7 -7 0 -14 q-7 7 0 14"/><path d="M14 82 h72"/>',
  baozi:'<path d="M50 28 c-17 0 -29 12 -29 26 q0 16 29 16 q29 0 29 -16 c0 -14 -12 -26 -29 -26 z"/><path d="M50 28 v-8"/><path d="M42 30 l-7 -7 M58 30 l7 -7"/>',
  dumpling:'<path d="M22 68 q2 -26 28 -26 q26 0 28 26 z"/><path d="M34 62 v-8 M44 58 v-9 M56 58 v-9 M66 62 v-8"/><path d="M16 76 h68"/>',
  noodle:'<path d="M18 54 h64 q-4 26 -32 26 q-28 0 -32 -26 z"/><path d="M30 54 q4 -13 10 -6 q4 -13 10 -5 q4 -13 10 -4"/><path d="M54 18 l-16 34 M64 22 l-20 30"/>',
  rice:'<path d="M18 54 h64 q-4 26 -32 26 q-28 0 -32 -26 z"/><path d="M28 54 q6 -18 22 -18 q16 0 22 18"/><path d="M40 28 q-4 -8 2 -12 M56 26 q4 -8 -2 -12"/>',
  friedEgg:'<path d="M28 52 q-7 -22 14 -27 q18 -4 24 12 q11 7 7 21 q-4 14 -22 14 q-23 0 -23 -20 z"/><circle cx="52" cy="55" r="11"/>',
  milk:'<path d="M34 34 h32 v46 h-32 z"/><path d="M34 34 l8 -14 h16 l8 14"/><path d="M34 50 h32"/><path d="M44 62 h12"/>',
  cookie:'<circle cx="50" cy="54" r="26"/><circle cx="40" cy="46" r="3.4" fill="#000" stroke="none"/><circle cx="60" cy="46" r="3.4" fill="#000" stroke="none"/><circle cx="48" cy="62" r="3.4" fill="#000" stroke="none"/><circle cx="64" cy="62" r="3.4" fill="#000" stroke="none"/>',
  icecream:'<path d="M38 52 l12 34 l12 -34 z"/><circle cx="50" cy="40" r="17"/><path d="M33 52 h34"/><path d="M42 44 l4 4 M52 36 l4 4"/>',
  lollipop:'<circle cx="50" cy="38" r="20"/><path d="M50 26 q11 2 11 12 q0 10 -11 10 q-8 0 -8 -8"/><path d="M50 58 v26"/>',

  /* --- 工程车 --- */
  excavator:'<rect x="22" y="66" width="46" height="16" rx="8"/><rect x="34" y="42" width="26" height="24" rx="3"/><path d="M40 48 h14 v10 h-14 z"/><path d="M58 44 l18 -18"/><path d="M76 26 l-10 38"/><path d="M60 62 h14 v8 q0 4 -6 4 h-8 z"/>',
  bulldozer:'<rect x="20" y="64" width="48" height="16" rx="8"/><path d="M28 64 v-18 h24 v18"/><path d="M32 54 h16 v8 h-16 z"/><path d="M54 56 h16"/><path d="M72 42 v36"/><path d="M64 78 h16"/>',
  crane:'<rect x="22" y="64" width="30" height="14" rx="4"/><path d="M34 64 v-44"/><path d="M34 20 l46 16"/><path d="M80 36 v18"/><path d="M75 54 h10 l-5 9 z"/><circle cx="30" cy="80" r="6"/><circle cx="46" cy="80" r="6"/>',
  loader:'<rect x="24" y="64" width="40" height="16" rx="8"/><rect x="30" y="42" width="26" height="22" rx="3"/><path d="M36 48 h14 v9 h-14 z"/><path d="M56 50 l16 -8"/><path d="M70 38 v18 h14 q0 7 -8 7 h-6"/>',
  roller:'<circle cx="30" cy="62" r="17"/><path d="M48 78 v-26 h26 v26"/><path d="M53 58 h16 v9 h-16 z"/><circle cx="80" cy="72" r="9"/><path d="M48 66 h-2"/>',
  dumptruck:'<path d="M14 70 h74"/><path d="M18 70 v-18 h16 v18"/><path d="M24 58 h8 v7 h-8 z"/><path d="M42 70 l4 -26 h36 l2 26"/><circle cx="34" cy="78" r="8"/><circle cx="70" cy="78" r="8"/>',
  mixer:'<path d="M12 70 h74"/><path d="M16 70 v-16 h14 v16"/><path d="M20 60 h8 v6 h-8 z"/><ellipse cx="58" cy="52" rx="21" ry="13" transform="rotate(-18 58 52)"/><path d="M46 46 l10 16 M58 42 l9 16"/><circle cx="34" cy="78" r="8"/><circle cx="70" cy="78" r="8"/>',
  firetruck:'<path d="M14 70 v-26 h30 v-12 h18 v12 h16 v26"/><path d="M18 50 h16 v9 h-16 z"/><path d="M46 38 h12 v10 h-12 z"/><path d="M28 32 h10"/><path d="M50 44 l26 -14 M56 50 l26 -14"/><circle cx="32" cy="76" r="8"/><circle cx="66" cy="76" r="8"/>',
  ambulance:'<path d="M14 70 v-30 h42 l16 16 v14 z"/><path d="M18 48 h16 v11 h-16 z"/><path d="M58 44 h6 M61 41 v6"/><path d="M78 58 h6"/><circle cx="32" cy="76" r="8"/><circle cx="66" cy="76" r="8"/>',
  tractor:'<circle cx="32" cy="64" r="17"/><circle cx="74" cy="72" r="11"/><path d="M18 50 h26 v14"/><path d="M44 50 l12 -8 h14 v22"/><path d="M52 46 h10"/>',

  /* --- 交通工具 --- */
  train:'<rect x="14" y="44" width="62" height="26" rx="4"/><path d="M56 44 v-14 h18 v14"/><path d="M60 34 h10 v7 h-10 z"/><path d="M24 44 v-10 h8 v10"/><path d="M30 30 q-2 -8 6 -10"/><path d="M20 58 h28"/><circle cx="34" cy="76" r="8"/><circle cx="60" cy="76" r="8"/>',
  bus:'<rect x="12" y="32" width="76" height="38" rx="6"/><path d="M20 40 h16 v13 h-16 z M42 40 h16 v13 h-16 z M64 40 h16 v13 h-16 z"/><path d="M12 62 h76"/><circle cx="32" cy="76" r="8"/><circle cx="68" cy="76" r="8"/>',
  car:'<path d="M10 66 v-12 q0 -7 9 -7 h7 l9 -11 h24 l10 11 h12 q8 0 8 7 v12 z"/><path d="M38 47 h14 v9 h-19 z"/><path d="M60 47 h9 l6 9 h-15 z"/><circle cx="32" cy="70" r="8"/><circle cx="68" cy="70" r="8"/>',
  plane:'<path d="M50 12 l6 24 l32 10 v9 l-32 -6 v15 l11 8 v7 l-17 -4 l-17 4 v-7 l11 -8 v-15 l-32 6 v-9 l32 -10 z"/>',
  ship:'<path d="M14 60 h72 l-10 20 h-52 z"/><path d="M36 60 v-18 h24 v18"/><path d="M62 42 v-12 h8 v12"/><path d="M10 86 q8 -6 16 0 q8 6 16 0 q8 -6 16 0 q8 6 16 0 q8 -6 16 0"/>',
  bike:'<circle cx="26" cy="64" r="16"/><circle cx="74" cy="64" r="16"/><path d="M26 64 l18 -22 h12 M44 42 l10 22 M54 42 l16 22 M38 64 h32"/><path d="M44 42 h-9"/>',
  moto:'<circle cx="24" cy="68" r="13"/><circle cx="76" cy="68" r="13"/><path d="M24 68 l14 -16 h18 l10 16"/><path d="M38 52 h20 v-12 h9"/><path d="M50 64 h16"/>',
  taxi:'<path d="M10 66 v-12 q0 -7 9 -7 h7 l9 -11 h24 l10 11 h12 q8 0 8 7 v12 z"/><path d="M40 47 h12 v9 h-17 z"/><path d="M42 26 h16 v9 h-16 z"/><circle cx="32" cy="70" r="8"/><circle cx="68" cy="70" r="8"/>',
  subway:'<rect x="26" y="18" width="48" height="54" rx="9"/><path d="M34 28 h32 v18 h-32 z"/><circle cx="39" cy="56" r="4" fill="#000" stroke="none"/><circle cx="61" cy="56" r="4" fill="#000" stroke="none"/><path d="M34 72 l-8 12 M66 72 l8 12 M24 84 h52"/>',
  truck:'<path d="M12 64 v-20 h18 v20"/><path d="M34 34 h46 v30"/><path d="M18 50 h8 v8 h-8 z"/><path d="M10 64 h76"/><circle cx="30" cy="72" r="8"/><circle cx="66" cy="72" r="8"/>',
  balloon:'<path d="M50 12 c15 0 23 12 23 25 c0 13 -10 21 -23 25 c-13 -4 -23 -12 -23 -25 c0 -13 8 -25 23 -25 z"/><rect x="42" y="72" width="16" height="13" rx="2"/><path d="M36 58 l8 14 M64 58 l-8 14 M46 12 q4 24 8 26"/>',

  /* --- 厨房日常 --- */
  pot:'<rect x="20" y="42" width="60" height="34" rx="6"/><path d="M20 42 q30 -16 60 0"/><path d="M14 52 h6 M80 52 h6"/><path d="M46 26 h8 v6 h-8 z"/>',
  bowl:'<path d="M16 46 h68 q-4 30 -34 30 q-30 0 -34 -30 z"/><path d="M16 46 q34 -8 68 0"/><path d="M40 82 h20"/>',
  spoon:'<ellipse cx="50" cy="32" rx="14" ry="18"/><path d="M50 50 v34"/>',
  chopsticks:'<path d="M40 14 l-6 68"/><path d="M58 14 l-6 68"/><path d="M38 26 h22"/>',
  mug:'<path d="M24 34 h40 v40 q0 8 -8 8 h-24 q-8 0 -8 -8 z"/><path d="M64 44 q15 4 15 12 q0 8 -15 12"/><path d="M34 22 q4 -6 0 -10 M46 22 q4 -6 0 -10"/>',
  kettle:'<path d="M28 40 h36 v34 q0 8 -8 8 h-20 q-8 0 -8 -8 z"/><path d="M34 40 q12 -10 24 0"/><path d="M64 46 l15 -10 l3 7 l-14 9"/><path d="M28 48 q-13 7 0 18"/>',
  knife:'<path d="M12 66 h52 q11 0 11 -9 q0 -9 -13 -9 h-50 z"/><path d="M76 48 h14 v14 h-14 z"/>',
  board:'<rect x="14" y="30" width="66" height="44" rx="6"/><path d="M62 30 v-9 h13 v9"/><path d="M14 62 h66"/>',
  cooker:'<rect x="22" y="40" width="56" height="34" rx="8"/><path d="M22 46 q28 -14 56 0"/><circle cx="50" cy="62" r="5"/><path d="M38 30 q2 -8 8 -10 M58 30 q-2 -8 -8 -10"/>',
  fridge:'<rect x="28" y="12" width="44" height="76" rx="4"/><path d="M28 40 h44"/><path d="M64 22 v12 M64 48 v12"/>',
  washer:'<rect x="20" y="18" width="60" height="64" rx="6"/><circle cx="50" cy="56" r="16"/><circle cx="31" cy="30" r="4"/><path d="M42 30 h28"/>',

  /* --- 道具 --- */
  egg:'<path d="M50 12 c-19 0 -31 29 -31 45 a31 31 0 0 0 62 0 c0 -16 -12 -45 -31 -45 z"/><path d="M30 44 l7 6 l-7 6 l7 6 M70 44 l-7 6 l7 6 l-7 6"/>',
  eggCrack:'<path d="M50 12 c-19 0 -31 29 -31 45 a31 31 0 0 0 62 0 c0 -16 -12 -45 -31 -45 z"/><path d="M31 38 l8 7 l-6 7 l9 5 l-6 8 l8 6 l-6 8 l8 5"/><path d="M70 40 l-7 7 l6 7 l-8 5 l5 8"/>',
  star:'<path d="M50 8 l12 26 l28 4 l-20 20 l5 28 l-25 -14 l-25 14 l5 -28 l-20 -20 l28 -4 z"/>',
  heart:'<path d="M50 84 C20 62 12 46 20 34 C28 22 44 24 50 36 C56 24 72 22 80 34 C88 46 80 62 50 84 z"/>',
  flower:'<circle cx="50" cy="28" r="12"/><circle cx="24" cy="50" r="12"/><circle cx="76" cy="50" r="12"/><circle cx="36" cy="76" r="12"/><circle cx="64" cy="76" r="12"/><circle cx="50" cy="53" r="10"/>',
  bubble:'<path d="M18 24 h64 v36 h-34 l-16 16 v-16 h-14 z"/><path d="M32 38 h34 M32 48 h22"/>',
  hand:'<path d="M34 78 q-12 -8 -12 -20 v-12 q0 -5 5 -5 q5 0 5 5 v12"/><path d="M32 52 v-18 q0 -5 5 -5 q5 0 5 5 v18"/><path d="M42 46 v-22 q0 -5 5 -5 q5 0 5 5 v22"/><path d="M52 48 v-16 q0 -5 5 -5 q5 0 5 5 v26 q0 22 -14 26"/>'
};

/* =========================================================
   数据
   ========================================================= */
var CATS = [
  {id:'animals', name:'动物', items:[
    {k:'dog',n:'小狗',en:'Dog'},{k:'cat',n:'小猫',en:'Cat'},{k:'duck',n:'小鸭',en:'Duck'},
    {k:'chick',n:'小鸡',en:'Chick'},{k:'sheep',n:'小羊',en:'Sheep'},{k:'cow',n:'小牛',en:'Cow'},
    {k:'pig',n:'小猪',en:'Pig'},{k:'rabbit',n:'小兔',en:'Rabbit'},{k:'horse',n:'小马',en:'Horse'},
    {k:'elephant',n:'大象',en:'Elephant'},{k:'monkey',n:'猴子',en:'Monkey'},{k:'frog',n:'青蛙',en:'Frog'}
  ]},
  {id:'fruit', name:'果蔬', items:[
    {k:'apple',n:'苹果',en:'Apple'},{k:'banana',n:'香蕉',en:'Banana'},{k:'orange',n:'橘子',en:'Orange'},
    {k:'grape',n:'葡萄',en:'Grape'},{k:'watermelon',n:'西瓜',en:'Watermelon'},{k:'strawberry',n:'草莓',en:'Strawberry'},
    {k:'pear',n:'梨',en:'Pear'},{k:'carrot',n:'胡萝卜',en:'Carrot'},{k:'tomato',n:'西红柿',en:'Tomato'},
    {k:'cucumber',n:'黄瓜',en:'Cucumber'},{k:'cabbage',n:'白菜',en:'Cabbage'},{k:'corn',n:'玉米',en:'Corn'}
  ]},
  {id:'food', name:'美食', items:[
    {k:'bread',n:'面包',en:'Bread'},{k:'cake',n:'蛋糕',en:'Cake'},{k:'baozi',n:'包子',en:'Bun'},
    {k:'dumpling',n:'饺子',en:'Dumpling'},{k:'noodle',n:'面条',en:'Noodles'},{k:'rice',n:'米饭',en:'Rice'},
    {k:'friedEgg',n:'鸡蛋',en:'Egg'},{k:'milk',n:'牛奶',en:'Milk'},{k:'cookie',n:'饼干',en:'Cookie'},
    {k:'icecream',n:'冰淇淋',en:'Ice cream'},{k:'lollipop',n:'棒棒糖',en:'Lollipop'}
  ]},
  {id:'construction', name:'工程车', items:[
    {k:'excavator',n:'挖掘机',en:'Excavator'},{k:'bulldozer',n:'推土机',en:'Bulldozer'},{k:'crane',n:'吊车',en:'Crane'},
    {k:'loader',n:'铲车',en:'Loader'},{k:'roller',n:'压路机',en:'Roller'},{k:'dumptruck',n:'翻斗车',en:'Dump truck'},
    {k:'mixer',n:'搅拌车',en:'Mixer'},{k:'firetruck',n:'消防车',en:'Fire engine'},{k:'ambulance',n:'救护车',en:'Ambulance'},
    {k:'tractor',n:'拖拉机',en:'Tractor'}
  ]},
  {id:'vehicles', name:'交通工具', items:[
    {k:'train',n:'火车',en:'Train'},{k:'bus',n:'公交车',en:'Bus'},{k:'car',n:'小汽车',en:'Car'},
    {k:'plane',n:'飞机',en:'Plane'},{k:'ship',n:'轮船',en:'Ship'},{k:'bike',n:'自行车',en:'Bike'},
    {k:'moto',n:'摩托车',en:'Motorcycle'},{k:'taxi',n:'出租车',en:'Taxi'},{k:'subway',n:'地铁',en:'Subway'},
    {k:'truck',n:'卡车',en:'Truck'},{k:'balloon',n:'热气球',en:'Balloon'}
  ]},
  {id:'kitchen', name:'厨房日常', items:[
    {k:'pot',n:'锅',en:'Pot'},{k:'bowl',n:'碗',en:'Bowl'},{k:'spoon',n:'勺子',en:'Spoon'},
    {k:'chopsticks',n:'筷子',en:'Chopsticks'},{k:'mug',n:'杯子',en:'Mug'},{k:'kettle',n:'水壶',en:'Kettle'},
    {k:'knife',n:'菜刀',en:'Knife'},{k:'board',n:'菜板',en:'Board'},{k:'cooker',n:'电饭锅',en:'Rice cooker'},
    {k:'fridge',n:'冰箱',en:'Fridge'},{k:'washer',n:'洗衣机',en:'Washer'}
  ]}
];

var EGG_ANIMALS = [
  {k:'duck',n:'小鸭',en:'Duck',sound:'嘎嘎嘎！小鸭摆摆屁股',hint:'（拍拍手臂，学小鸭“嘎嘎”叫）'},
  {k:'cat',n:'小猫',en:'Cat',sound:'喵——小猫伸了个懒腰',hint:'（用手当爪子，轻轻“喵”一声）'},
  {k:'dog',n:'小狗',en:'Dog',sound:'汪汪汪！小狗摇摇尾巴',hint:'（拍拍手，学小狗“汪汪”）'},
  {k:'chick',n:'小鸡',en:'Chick',sound:'叽叽叽！小鸡琢小米',hint:'（手指点头，学小鸡“叽叽”）'},
  {k:'sheep',n:'小羊',en:'Sheep',sound:'咩——小羊在吃青草',hint:'（下巴抬一点，学小羊“咩”）'},
  {k:'cow',n:'小牛',en:'Cow',sound:'哞——小牛慢悠悠走过来',hint:'（压低声音，学小牛“哞”）'}
];

var SPEAK_CARDS = [
  {w:'抱抱',en:'Bao bao · Hug',tip:'大人张开手臂，等宝宝扑进怀里：来，抱抱！'},
  {w:'蛋蛋',en:'Dan dan · Egg',tip:'敲敲鸡蛋：蛋蛋，圆圆的蛋蛋。'},
  {w:'肉肉',en:'Rou rou · Meat',tip:'吃饭时夹一筷子：这是肉肉，香香的肉肉。'},
  {w:'面面',en:'Mian mian · Noodles',tip:'端上一碗面：热乎乎的面面，吹一吹。'},
  {w:'饭饭',en:'Fan fan · Rice',tip:'开饭前说：宝宝，吃饭饭啦。'},
  {w:'菜菜',en:'Cai cai · Veggies',tip:'把青菜夹到碗里：菜菜绿绿的，啊呜一口。'},
  {w:'果果',en:'Guo guo · Fruit',tip:'洗好一个苹果：果果红红的，甜甜的。'},
  {w:'糖糖',en:'Tang tang · Candy',tip:'摊开手心：糖糖在哪里呀？'},
  {w:'水水',en:'Shui shui · Water',tip:'递上水杯：喝一口水水，咕咚。'},
  {w:'帽帽',en:'Mao mao · Hat',tip:'出门前把帽子递过去：戴帽帽，出门玩。'},
  {w:'鞋鞋',en:'Xie xie · Shoes',tip:'蹲下来：穿鞋鞋，我们去散步。'},
  {w:'灯灯',en:'Deng deng · Light',tip:'抱着宝宝指灯：灯灯亮了，亮堂堂。'}
];

var ACT_CARDS = [
  {w:'和我一起拍三下手',en:'Clap three times!',tip:'大人数“一、二、三”，边数边和宝宝拍手。'},
  {w:'摸摸自己的小脑袋',en:'Pat your head!',tip:'大人先摸自己的头，再轻轻摸宝宝的头。'},
  {w:'跺跺小脚，咚咚响',en:'Stamp your feet!',tip:'一起跺脚，配上“咚、咚”的声音。'},
  {w:'举高高，飞起来',en:'Up so high!',tip:'大人抱住宝宝腋下轻轻举起，注意护好脖子。'},
  {w:'挥挥手，说再见',en:'Wave bye-bye!',tip:'一边挥手一边说“再见”，重复三遍。'},
  {w:'抱一抱妈妈',en:'Give a big hug!',tip:'张开手说：来，抱一抱，抱得紧紧的。'},
  {w:'蹲一蹲，像小青蛙',en:'Squat down!',tip:'大人示范蹲下，再“呱”一声跳起来。'},
  {w:'转个圈圈',en:'Spin around!',tip:'拉着宝宝的手慢慢转半圈，别转太快。'},
  {w:'拍拍小肚子',en:'Pat your tummy!',tip:'边拍边说：肚子圆鼓鼓，吃饱啦。'},
  {w:'指指小鼻子',en:'Touch your nose!',tip:'大人先指自己的鼻子，再问宝宝：“鼻子呢？”'},
  {w:'学小猫叫一声',en:'Meow like a cat!',tip:'一起“喵——”，看谁叫得像。'},
  {w:'小手藏起来，不见了',en:'Hide your hands!',tip:'把手藏到背后，再说“哇，出来啦”。'}
];

/* 找谁呀用的题库（动物 + 果蔬 + 美食） */
var FIND_POOL = CATS[0].items.concat(CATS[1].items).concat(CATS[2].items);

/* 嘀嘀出发的 12 种车船 */
var GO_LIST = [
  {k:'car',n:'小汽车'},{k:'train',n:'火车'},{k:'firetruck',n:'消防车'},{k:'excavator',n:'挖掘机'},
  {k:'crane',n:'吊车'},{k:'loader',n:'铲车'},{k:'roller',n:'压路机'},{k:'dumptruck',n:'翻斗车'},
  {k:'bus',n:'公交车'},{k:'plane',n:'小飞机'},{k:'ship',n:'小轮船'},{k:'ambulance',n:'救护车'}
];

var HONKS = ['嘟嘟——','嘀嘀——','叭叭——','呜——'];
