window.SHADERS = {
cardVert: `
uniform float uX, uS, uGrid, uCW, uMobile, uScroll, uTopF, uBotF, uK, uAng;
uniform vec2 uRes;
uniform vec4 uGR;
varying vec2 vUv;
varying vec2 vSize;
void main(){
  float u = position.x + .5;
  float v = .5 - position.y;
  float W = uRes.x, H = uRes.y;
  float k = mix(1.0, 1.0/1.6, uMobile);
  float sk = uS * uK;
  float dxn = uX + position.x * uCW * sk;
  float topY = H * (uTopF - .03 * smoothstep(.30, .45, abs(dxn) * k));
  float botY = H * (uBotF - mix(.135, .085, uMobile) * smoothstep(.12, .39, abs(uX) * k));
  float cy = (topY + botY) * .5;
  float h = (botY - topY) * sk;
  /* Coverflow: دوران Y مع منظور — البطاقة المركزية مستقيمة، والجانبية تميل نحو المركز بحسب المسافة المستمرة */
  float px = position.x * uCW * W * sk;
  float ang = uAng;
  float z = -sign(uX) * px * sin(ang);
  float pf = 1.0 / (1.0 + z / (H * 1.1));
  vec2 strip = vec2(W * .5 + uX * W + px * cos(ang) * pf, cy + (v - .5) * h * pf);
  vec2 gsz = uGR.zw * uS;
  vec2 grid = uGR.xy + uGR.zw * .5 + (vec2(u, v) - .5) * gsz - vec2(0.0, uScroll);
  vec2 p = mix(strip, grid, uGrid);
  vUv = vec2(u, v);
  vSize = mix(vec2(uCW * W * sk, h), gsz, uGrid);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);
}`,

cardFrag: `
precision highp float;
uniform sampler2D uTex;
uniform float uRev, uSeed, uLoaded, uHover, uAlpha, uAsp, uDim;
varying vec2 vUv;
varying vec2 vSize;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
/* Contain: التصميم يظهر كاملًا بنسبته الأصلية داخل خانة البطاقة، بلا قص ولا خلفيات تعبئة */
vec2 imgSize(){
  float sa = vSize.x / max(vSize.y, 1.0);
  return uAsp > sa ? vec2(vSize.x, vSize.x / uAsp) : vec2(vSize.y * uAsp, vSize.y);
}
vec2 texUv(vec2 r){ return vec2(r.x, 1.0 - r.y); }
void main(){
  vec2 p = (vUv - .5) * vSize;
  vec2 isz = imgSize();
  float rad = min(isz.x, isz.y) * .05;
  vec2 q = abs(p) - isz * .5 + rad;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
  float a = 1.0 - smoothstep(-.8, .8, d);
  vec2 r = clamp(p / isz + .5, 0.0, 1.0);
  vec3 col = uLoaded > .5 ? texture2D(uTex, texUv(r)).rgb : vec3(.05);
  vec2 g = vec2(5.0, 7.0);
  vec2 cell = floor(r * g);
  float rr = hash(cell + uSeed) * .92 + .04;
  if (rr > uRev) col = vec3(.043, .043, .058);
  else if (uRev - rr < .12 && uRev < .999 && uLoaded > .5) {
    vec3 px = texture2D(uTex, texUv((cell + .5) / g)).rgb * .8;
    col = mix(col, px, .85);
  }
  col *= uDim * (1.0 + .08 * uHover);
  gl_FragColor = vec4(col, a * uAlpha);
}`,

bgVert: `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,

bgFrag: `
precision highp float;
uniform vec3 uBase;
varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  float rd = clamp(length(vUv - .5) * 1.414, 0.0, 1.0);
  vec3 c = uBase * (1.0 + .25 * (1.0 - rd));
  c += (hash(gl_FragCoord.xy) - .5) * .012;
  gl_FragColor = vec4(c, 1.0);
}`,

glassFrag: `
precision highp float;
uniform sampler2D uScene;
uniform vec2 uSize;
uniform float uT, uRim, uTaps, uMood;
varying vec2 vUv;
float sdf(vec2 px){
  float R = .22 * min(uSize.x, uSize.y);
  vec2 q = abs(px - uSize * .5) - uSize * .5 + R;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - R;
}
vec3 scene(vec2 px){ return texture2D(uScene, clamp(px / uSize, 0.0, 1.0)).rgb; }
void main(){
  vec2 px = vUv * uSize;
  float m = min(uSize.x, uSize.y);
  float d = -sdf(px);
  float rim = .17 * m * (1.0 + .3 * smoothstep(.25, 0.0, vUv.y));
  float t = clamp(1.0 - d / rim, 0.0, 1.0);
  vec2 e = vec2(1.0, 0.0);
  vec2 n = vec2(sdf(px + e.xy) - sdf(px - e.xy), sdf(px + e.yx) - sdf(px - e.yx));
  n = length(n) > 1e-5 ? normalize(n) : vec2(0.0);
  vec2 off = -n * t * t * rim * .46 * uRim;
  vec3 col;
  if (t < .001) col = scene(px);
  else {
    vec2 tg = vec2(-n.y, n.x) * t * t * t * .003 * m;
    col = vec3(0.0);
    float cnt = 0.0;
    for (int i = 0; i < 5; i++) {
      if (float(i) >= uTaps) break;
      vec2 s = uTaps > 1.5 ? tg * (float(i) / (uTaps - 1.0) - .5) * 2.0 : vec2(0.0);
      col.r += scene(px + off * 1.06 + s).r;
      col.g += scene(px + off * 1.00 + s).g;
      col.b += scene(px + off * 0.94 + s).b;
      cnt += 1.0;
    }
    col /= cnt;
  }
  float T = uT;
  float W = uSize.x, H = uSize.y;
  float ang = atan((px.y - H * .5) / H, (px.x - W * .5) / W);
  float lr = .5 + .5 * (.62 * sin(2.0*ang + .55*T) + .38 * sin(3.0*ang - .41*T + 1.7));
  float lg = .5 + .5 * (.62 * sin(2.0*ang - .47*T + 2.3) + .38 * sin(ang - .33*T + 4.1));
  float lb = .5 + .5 * (.62 * sin(ang + .38*T + 4.6) + .38 * sin(3.0*ang + .52*T + .9));
  vec3 L = smoothstep(vec3(.32), vec3(.9), vec3(lr, lg, lb));
  L.g *= 1.0 - .65 * L.r;
  float k = min(min(min(px.x, W - px.x) / (.12 * W), px.y / (.19 * H)), (H - px.y) / (.09 * H));
  float mask = pow(1.0 - clamp(k, 0.0, 1.0), 1.7);
  vec3 light = L + vec3(.30, .10, .19);                       // maroon carrier
  float gold = smoothstep(.55, .97, .5 + .5 * sin(2.0*ang - .29*T + 1.2));
  light += vec3(.79, .58, .24) * gold * .55;                  // quiet gold patch
  light = mix(light, vec3(dot(light, vec3(.299, .587, .114))), .12);
  vec3 wine = vec3(.60, .13, .24), amber = vec3(.86, .61, .22), rose = vec3(.82, .46, .43);
  vec3 cine = wine * (.30 + .95 * L.r) + amber * L.g * .85 + rose * L.b * .72;
  light = mix(light, cine, uMood);
  col += light * mask * .34;
  gl_FragColor = vec4(col, 1.0);
}`
};
