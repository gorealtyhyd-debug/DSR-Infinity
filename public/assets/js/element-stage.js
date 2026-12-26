(function () {
  if (customElements.get('element-stage')) return;
  const URL3 = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
  const TAU = Math.PI * 2;
  let RES = 1024;

  // ---------- JS value noise (for canvas textures) ----------
  const hash = (x, y, z) => { let h = x * 374761393 + y * 668265263 + z * 2147483647; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) & 0xffffff) / 0xffffff; };
  const lerp = (a, b, t) => a + (b - a) * t, sm = t => t * t * (3 - 2 * t);
  function noise3(x, y, z) {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = sm(x - xi), yf = sm(y - yi), zf = sm(z - zi);
    const c = (a, b, d) => hash(xi + a, yi + b, zi + d);
    return lerp(lerp(lerp(c(0, 0, 0), c(1, 0, 0), xf), lerp(c(0, 1, 0), c(1, 1, 0), xf), yf), lerp(lerp(c(0, 0, 1), c(1, 0, 1), xf), lerp(c(0, 1, 1), c(1, 1, 1), xf), yf), zf);
  }
  const fbm = (x, y, z, o = 5) => { let v = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { v += a * noise3(x * f, y * f, z * f); f *= 2.03; a *= 0.5; } return v; };
  function sphereTex(W, H, fn) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const img = g.createImageData(W, H);
    for (let y = 0; y < H; y++) { const lat = (0.5 - y / H) * Math.PI, cl = Math.cos(lat), sl = Math.sin(lat);
      for (let x = 0; x < W; x++) { const lon = x / W * TAU; const col = fn(cl * Math.cos(lon), sl, cl * Math.sin(lon), lat); const i = (y * W + x) * 4; img.data[i] = col[0]; img.data[i + 1] = col[1]; img.data[i + 2] = col[2]; img.data[i + 3] = col[3] == null ? 255 : col[3]; } }
    g.putImageData(img, 0, 0); return c;
  }
  const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  function glowTex(inner, outer) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, inner); gr.addColorStop(0.35, outer); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return c;
  }

  const GLSL_NOISE = `
  vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;} vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
  vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);} vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
  float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;

  function atmosphere(THREE, r, color, power, alpha) {
    return new THREE.Mesh(new THREE.SphereGeometry(r, 64, 48), new THREE.ShaderMaterial({
      uniforms: { c: { value: new THREE.Color(color) }, p: { value: power }, a: { value: alpha } },
      vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `uniform vec3 c; uniform float p; uniform float a; varying vec3 vN; varying vec3 vV; void main(){ float f=pow(clamp(1.0-abs(dot(vN,vV)),0.,1.),p); gl_FragColor=vec4(c,f*a); }`,
      side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false,
    }));
  }

  function build(THREE, kind) {
    const g = new THREE.Group(); let update = () => {};
    if (kind === 'earth') {
      const ocean1 = hex('#10283a'), ocean2 = hex('#2b5a6b'), land1 = hex('#5d6a3e'), land2 = hex('#8f8a5c'), land3 = hex('#b3a07c'), ice = hex('#e9e4da');
      const map = sphereTex(RES, RES / 2, (x, y, z, lat) => {
        const h = fbm(x * 1.8 + 3, y * 1.8, z * 1.8, 6);
        if (Math.abs(lat) > 1.22 + (h - 0.5) * 0.3) return [...ice];
        if (h < 0.53) return [...mix(ocean1, ocean2, Math.max(0, (h - 0.35) / 0.18))];
        const t = Math.min(1, (h - 0.53) / 0.2); const d = fbm(x * 6, y * 6, z * 6, 3);
        return [...(t < 0.5 ? mix(land1, land2, t * 2 * d + 0.2) : mix(land2, land3, (t - 0.5) * 2))];
      });
      const clouds = sphereTex(RES, RES / 2, (x, y, z) => { const n = fbm(x * 3.2 + 10, y * 3.2 + 4, z * 3.2, 5); const a = Math.max(0, (n - 0.52) / 0.2); return [255, 255, 255, Math.min(255, a * 230)]; });
      const tex = new THREE.CanvasTexture(map); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const earth = new THREE.Mesh(new THREE.SphereGeometry(1.15, 128, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, metalness: 0.05 }));
      const cl = new THREE.Mesh(new THREE.SphereGeometry(1.17, 96, 72), new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(clouds), transparent: true, depthWrite: false, roughness: 1 }));
      g.add(earth, cl, atmosphere(THREE, 1.32, '#9CC9E4', 3.2, 1.1));
      g.rotation.z = 0.41;
      update = t => { earth.rotation.y = t * 0.08; cl.rotation.y = t * 0.1; };
    } else if (kind === 'fire') {
      const mat = new THREE.ShaderMaterial({
        uniforms: { t: { value: 0 } },
        vertexShader: `varying vec3 vP; varying vec3 vN; varying vec3 vV; void main(){ vP=position; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
        fragmentShader: GLSL_NOISE + `uniform float t; varying vec3 vP; varying vec3 vN; varying vec3 vV;
          void main(){ vec3 p=vP*1.6; float n=snoise(p+vec3(0.,t*.25,0.))*.5+snoise(p*2.3-vec3(t*.18))*.3+snoise(p*5.1+vec3(t*.4))*.2; n=n*.5+.5;
          vec3 c=mix(vec3(.35,.06,.02),vec3(.95,.38,.08),smoothstep(.25,.6,n)); c=mix(c,vec3(1.,.82,.45),smoothstep(.62,.85,n));
          float rim=pow(1.-max(dot(vN,vV),0.),2.); c+=vec3(1.,.55,.2)*rim*.9; gl_FragColor=vec4(c,1.); }`,
      });
      const sun = new THREE.Mesh(new THREE.SphereGeometry(1.0, 128, 96), mat);
      const cor = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(glowTex('rgba(255,190,110,.95)', 'rgba(230,110,40,.35)')), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      cor.scale.setScalar(4.2);
      const cor2 = cor.clone(); cor2.material = cor.material.clone(); cor2.material.opacity = 0.5; cor2.scale.setScalar(6);
      const eg = new THREE.BufferGeometry(), N = 160, ep = new Float32Array(N * 3), seeds = [];
      for (let k = 0; k < N; k++) seeds.push([new THREE.Vector3().randomDirection(), Math.random(), 0.4 + Math.random() * 0.8]);
      eg.setAttribute('position', new THREE.BufferAttribute(ep, 3));
      const embers = new THREE.Points(eg, new THREE.PointsMaterial({ color: '#FFC58A', size: 0.035, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
      g.add(cor2, cor, sun, embers);
      update = t => { mat.uniforms.t.value = t; sun.rotation.y = t * 0.05;
        const s = 1 + Math.sin(t * 1.3) * 0.03; cor.scale.setScalar(4.2 * s); cor2.scale.setScalar(6 * (2 - s));
        for (let k = 0; k < N; k++) { const [d, o, sp] = seeds[k]; const life = (t * 0.12 * sp + o) % 1; const r = 1.02 + life * 1.1; ep[k * 3] = d.x * r; ep[k * 3 + 1] = d.y * r + life * 0.4; ep[k * 3 + 2] = d.z * r; }
        eg.attributes.position.needsUpdate = true; };
    } else if (kind === 'water') {
      const geo = new THREE.SphereGeometry(1.05, 160, 120), base = geo.attributes.position.array.slice();
      const orb = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#7FB5BE', roughness: 0.02, metalness: 0, transmission: 1, thickness: 1.6, ior: 1.33, clearcoat: 1, clearcoatRoughness: 0.02, attenuationColor: new THREE.Color('#2E6B75'), attenuationDistance: 1.4, envMapIntensity: 1.4 }));
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.34, 48, 32), new THREE.MeshStandardMaterial({ color: '#D8F0F2', emissive: '#6FB3BC', emissiveIntensity: 0.9, roughness: 0.2 }));
      const drops = []; for (let k = 0; k < 7; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.06 + Math.random() * 0.08, 32, 24), orb.material); g.add(d); drops.push([d, Math.random() * TAU, 1.45 + Math.random() * 0.45, (Math.random() - 0.5) * 1.2, 0.3 + Math.random() * 0.5]); }
      const rip = []; for (let k = 0; k < 3; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.004, 8, 200), new THREE.MeshBasicMaterial({ color: '#CFE6EA', transparent: true, opacity: 0.4 })); r.rotation.x = Math.PI / 2; g.add(r); rip.push(r); }
      g.add(core, orb, atmosphere(THREE, 1.22, '#8FD0DA', 2.6, 0.7)); let fr = 0;
      update = t => {
        if ((fr++ & 1) === 0) { const p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const x = base[k * 3], y = base[k * 3 + 1], z = base[k * 3 + 2]; const d = 1 + 0.045 * Math.sin(x * 4 + t * 1.4) * Math.sin(y * 5 + t * 1.1) + 0.025 * Math.sin(z * 9 - t * 2.2); p.setXYZ(k, x * d, y * d, z * d); } p.needsUpdate = true; geo.computeVertexNormals(); }
        orb.rotation.y = t * 0.15;
        drops.forEach(([d, a, r, y, s]) => d.position.set(Math.cos(a + t * s) * r, y + Math.sin(t * s * 2 + a) * 0.1, Math.sin(a + t * s) * r));
        rip.forEach((r, k) => { const ph = (t * 0.25 + k / 3) % 1; r.scale.setScalar(0.8 + ph * 0.9); r.material.opacity = 0.45 * (1 - ph); r.position.y = -1.15; });
      };
    } else if (kind === 'space') {
      const b = ['#E9DCC6', '#C9AE8E', '#9C7A63', '#6E4B55', '#B99C82', '#E3D2B8'].map(hex);
      const map = sphereTex(RES, RES / 2, (x, y, z, lat) => { const n = fbm(x * 3, y * 12, z * 3, 4); const v = (Math.sin(lat * 14 + n * 3.2) * 0.5 + 0.5) * (b.length - 1); const i = Math.floor(v); return [...mix(b[i], b[Math.min(b.length - 1, i + 1)], v - i)]; });
      const tex = new THREE.CanvasTexture(map); tex.colorSpace = THREE.SRGBColorSpace;
      const planet = new THREE.Mesh(new THREE.SphereGeometry(0.85, 128, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }));
      const rg = new THREE.RingGeometry(1.1, 2.0, 256, 1), pos = rg.attributes.position, uv = rg.attributes.uv, v3 = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) { v3.fromBufferAttribute(pos, i); uv.setXY(i, (v3.length() - 1.1) / 0.9, 0.5); }
      const rc = document.createElement('canvas'); rc.width = 512; rc.height = 4; const rx = rc.getContext('2d');
      for (let i = 0; i < 512; i++) { const u = i / 512, n = noise3(u * 40, 0, 0), a = (u < 0.06 ? 0 : 0.25 + n * 0.6) * (u > 0.58 && u < 0.64 ? 0.1 : 1) * (1 - Math.pow(u, 6)); const c = mix(hex('#EADCC4'), hex('#A88A70'), n); rx.fillStyle = `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; rx.fillRect(i, 0, 1, 4); }
      const rt = new THREE.CanvasTexture(rc); rt.colorSpace = THREE.SRGBColorSpace;
      const ring = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ map: rt, transparent: true, side: THREE.DoubleSide, roughness: 0.9, depthWrite: false }));
      ring.rotation.x = Math.PI / 2 - 0.25;
      const moon = new THREE.Mesh(new THREE.SphereGeometry(0.13, 48, 32), new THREE.MeshStandardMaterial({ color: '#D9D1C6', roughness: 0.9 }));
      const tilt = new THREE.Group(); tilt.rotation.z = 0.35; tilt.add(planet, ring); g.add(tilt, moon, atmosphere(THREE, 0.95, '#E6D3B8', 3.5, 0.6));
      update = t => { planet.rotation.y = t * 0.12; moon.position.set(Math.cos(t * 0.5) * 2.3, Math.sin(t * 0.5) * 0.5, Math.sin(t * 0.5) * 2.3); };
    } else {
      const glass = c => new THREE.MeshPhysicalMaterial({ color: c, metalness: 0.1, roughness: 0.06, transmission: 0.85, thickness: 0.4, clearcoat: 1, envMapIntensity: 1.5 });
      const rings = [[1.25, 0.035, '#EEF3F6'], [1.0, 0.045, '#C9DCE7'], [0.75, 0.05, '#A9C4D6']].map(([r, w, c]) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, w, 24, 200), glass(c)); g.add(m); return m; });
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.38, 64, 48), glass('#FFFFFF')); g.add(core);
      const puffT = new THREE.CanvasTexture(glowTex('rgba(255,255,255,.55)', 'rgba(240,244,248,.18)'));
      const puffs = []; for (let k = 0; k < 16; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0.35 })); s.scale.setScalar(0.6 + Math.random() * 0.9); g.add(s); puffs.push([s, Math.random() * TAU, 1.5 + Math.random() * 0.6, (Math.random() - 0.5) * 1.4, 0.1 + Math.random() * 0.2]); }
      const N = 320, sg = new THREE.BufferGeometry(), sp = new Float32Array(N * 3); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
      g.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#F2F7FA', size: 0.022, transparent: true, opacity: 0.8, depthWrite: false })));
      update = t => {
        rings[0].rotation.set(t * 0.5, t * 0.25, 0); rings[1].rotation.set(0, t * 0.7, t * 0.35); rings[2].rotation.set(t * 0.8, 0, t * 0.6);
        puffs.forEach(([s, a, r, y, v]) => s.position.set(Math.cos(a + t * v) * r, y + Math.sin(t * 0.4 + a) * 0.1, Math.sin(a + t * v) * r));
        for (let k = 0; k < N; k++) { const f = k / N, strand = k % 3, a = f * TAU * 3 + t * (0.6 + strand * 0.15) + strand * 2.1, r = 1.55 + Math.sin(f * 20 + t) * 0.08; sp[k * 3] = Math.cos(a) * r; sp[k * 3 + 1] = Math.sin(a * 0.5 + strand) * 0.55; sp[k * 3 + 2] = Math.sin(a) * r; }
        sg.attributes.position.needsUpdate = true;
      };
    }
    return { g, update, kind };
  }

  class ElementStage extends HTMLElement {
    static get observedAttributes() { return ['kind']; }
    attributeChangedCallback(n, o, v) { if (n === 'kind') this.want = v || 'earth'; }
    connectedCallback() {
      if (this._init) return; this._init = true;
      this.want = this.getAttribute('kind') || 'earth'; this.mini = this.hasAttribute('mini') && this.getAttribute('mini') !== 'false';
      Object.assign(this.style, { display: 'block', position: 'relative', width: '100%', height: '100%' });
      this.boot().catch(e => console.error('element-stage', e));
    }
    disconnectedCallback() { cancelAnimationFrame(this.raf); this.ro && this.ro.disconnect(); this.io && this.io.disconnect(); if (this.renderer) { this.renderer.dispose(); this.renderer.domElement.remove(); } this._init = false; }
    async boot() {
      const THREE = await import(URL3); if (!this.isConnected) return;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.setClearColor(0, 0);
      Object.assign(renderer.domElement.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', cursor: this.mini ? 'pointer' : 'grab', pointerEvents: this.mini ? 'none' : 'auto' });
      this.appendChild(renderer.domElement); this.renderer = renderer;
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100); cam.position.set(0, 0.3, 7.6); cam.lookAt(0, 0, 0);
      const pm = new THREE.PMREMGenerator(renderer), env = new THREE.Scene();
      const eg = new THREE.SphereGeometry(20, 32, 16), cols = [], ps = eg.attributes.position;
      for (let i = 0; i < ps.count; i++) { const y = ps.getY(i) / 20, c = new THREE.Color('#12050A').lerp(new THREE.Color('#E8DCCB'), Math.max(0, y) * 0.8); cols.push(c.r, c.g, c.b); }
      eg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
      env.add(new THREE.Mesh(eg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
      [[8, 10, 6, 7, 4], [-10, 3, -4, 5, 1.6], [0, -6, 10, 9, 0.7]].forEach(([x, y, z, s, k]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k * 0.96, k * 0.9), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); });
      scene.environment = pm.fromScene(env, 0.04).texture;
      scene.add(new THREE.AmbientLight(0xffffff, 0.08));
      const sunL = new THREE.DirectionalLight(0xfff0dc, 2.6); sunL.position.set(-4, 2.5, 4); scene.add(sunL);
      const rim = new THREE.DirectionalLight(0xB5A391, 1.2); rim.position.set(5, 1, -3); scene.add(rim);
      const sg = new THREE.BufferGeometry(), sp = [];
      for (let i = 0; i < 900; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(18 + Math.random() * 14); if (v.z > 4) v.z *= -1; sp.push(v.x, v.y, v.z); }
      sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
      const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#F4EADF', size: 0.06, transparent: true, opacity: 0.7, depthWrite: false })); if (!this.mini) scene.add(stars);
      const holder = new THREE.Group(); scene.add(holder);
      const cache = {};
      let obj = null, scale = 0;
      const get = k => { if (!cache[k]) { RES = this.mini ? 256 : 1024; cache[k] = build(THREE, k); } return cache[k]; };
      let rx = 0, ry = 0, trx = 0, try_ = 0, drag = null, spin = 0;
      const el = renderer.domElement;
      el.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, sx: spin }; el.setPointerCapture(e.pointerId); el.style.cursor = 'grabbing'; });
      el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); trx = ((e.clientY - r.top) / r.height - 0.5) * 0.35; try_ = ((e.clientX - r.left) / r.width - 0.5) * 0.5; if (drag) spin = drag.sx + (e.clientX - drag.x) * 0.01; });
      const up = () => { drag = null; el.style.cursor = 'grab'; };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', () => { trx = 0; try_ = 0; });
      const resize = () => {
        const w = Math.max(10, this.clientWidth), h = Math.max(10, this.clientHeight);
        renderer.setSize(w, h, false);
        cam.aspect = w / h;
        cam.position.z = this.mini ? 3.4 : (w / h < 1 ? 7.6 / (w / h) * 0.9 : 7.6);
        cam.updateProjectionMatrix();
      };
      this.ro = new ResizeObserver(resize); this.ro.observe(this); resize();
      this.vis = true;
      if ('IntersectionObserver' in window) { this.io = new IntersectionObserver(es => es.forEach(e => this.vis = e.isIntersecting)); this.io.observe(this); }
      const clock = new THREE.Clock();
      const loop = () => {
        this.raf = requestAnimationFrame(loop);
        if (!this.vis) return;
        const t = clock.getElapsedTime();
        if (!obj) { obj = get(this.want); holder.add(obj.g); scale = 0; }
        if (obj.kind !== this.want) { scale += (0 - scale) * 0.14; if (scale < 0.03) { holder.remove(obj.g); obj = get(this.want); holder.add(obj.g); scale = 0.03; } }
        else scale += (1 - scale) * 0.07;
        const e = scale;
        holder.scale.setScalar(0.001 + e);
        holder.rotation.y = (1 - e) * 1.2 + spin + ry; 
        rx += (trx - rx) * 0.05; ry += (try_ - ry) * 0.05; holder.rotation.x = rx;
        holder.position.y = Math.sin(t * 0.8) * 0.05;
        obj.update(t);
        stars.rotation.y = t * 0.004;
        renderer.render(scene, cam);
      };
      loop();
    }
  }
  customElements.define('element-stage', ElementStage);
})();
