import { useEffect, useRef, useState } from 'react';

/* Realistic 3D fabrication sequence (Three.js):
   raw brushed-steel sheet -> laser gantry cuts the tabletop disc (spark particles)
   -> flat blank rolls into a tapered pedestal tube -> welding torch lays seam beads
   -> assembly + Champagne Gold PVD on a presenting turntable.
   Timeline is scrubbable, auto-plays/loops, and the camera can be orbited by dragging. */

const DURATION = 18;
export const FAB3_STEPS = [
  { title: 'Raw SS sheet', body: 'A brushed stainless sheet is laid on the bench — this is where every piece starts.', at: 0 },
  { title: 'Laser cutting', body: 'The gantry head follows the programmed contour, showering sparks as the tabletop disc is cut free.', at: 3 },
  { title: 'Forming the pedestal', body: 'A flat blank is rolled into a tapered tube and the disc edge is rolled smooth.', at: 7 },
  { title: 'Welding', body: 'The torch lays molten seam beads — up the pedestal seam, then around the top joint.', at: 10.5 },
  { title: 'PVD gold finish', body: 'Polished and coated in Champagne Gold PVD, the finished table presents on the turntable.', at: 14 },
];
const stepFor = (t: number) => (t >= 14 ? 4 : t >= 10.5 ? 3 : t >= 7 ? 2 : t >= 3 ? 1 : 0);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const smooth = (v: number) => v * v * (3 - 2 * v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function Fabrication3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const tRef = useRef(0);
  const playingRef = useRef(true);
  const orbitRef = useRef({ az: 0, pol: 0 });
  const [playing, setPlaying] = useState(true);
  const [displayT, setDisplayT] = useState(0);
  useEffect(() => { playingRef.current = playing; }, [playing]);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const THREE = await import('three');
      const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');
      if (disposed || !mountRef.current) return;
      const mount = mountRef.current;
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.className = 'fab3d-canvas';
      mount.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0d0b08);
      scene.fog = new THREE.Fog(0x0d0b08, 7, 16);
      const camera = new THREE.PerspectiveCamera(40, 1.6, 0.1, 60);
      try {
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      } catch { /* lights below still carry the scene */ }

      // lights
      scene.add(new THREE.HemisphereLight(0xfff2d8, 0x1a140c, 0.35));
      const key = new THREE.DirectionalLight(0xffeec4, 2.4);
      key.position.set(3.5, 5, 2.5);
      key.castShadow = true;
      key.shadow.mapSize.set(2048, 2048);
      key.shadow.camera.left = -3.5; key.shadow.camera.right = 3.5;
      key.shadow.camera.top = 3.5; key.shadow.camera.bottom = -3.5;
      key.shadow.bias = -0.0004;
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xbfd0ff, 0.9);
      rim.position.set(-4, 2.5, -3.5);
      scene.add(rim);
      const arcLight = new THREE.PointLight(0xffb84d, 0, 4, 1.6);
      scene.add(arcLight);

      // procedural brushed-steel texture (roughness + bump)
      const makeBrushed = () => {
        const cv = document.createElement('canvas');
        cv.width = 512; cv.height = 512;
        const g = cv.getContext('2d') as CanvasRenderingContext2D;
        g.fillStyle = '#8a8a8a'; g.fillRect(0, 0, 512, 512);
        for (let i = 0; i < 2600; i++) {
          const y = Math.random() * 512;
          const light = Math.random() > 0.5;
          g.strokeStyle = light ? `rgba(255,255,255,${Math.random() * 0.16})` : `rgba(0,0,0,${Math.random() * 0.16})`;
          g.lineWidth = Math.random() * 1.4;
          const x = Math.random() * -80;
          g.beginPath(); g.moveTo(x, y); g.lineTo(x + 180 + Math.random() * 420, y + (Math.random() - 0.5) * 2); g.stroke();
        }
        const tex = new THREE.CanvasTexture(cv);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(2, 1);
        return tex;
      };
      const brushed = makeBrushed();
      const steelMat = new THREE.MeshStandardMaterial({ color: 0xb9bec6, metalness: 0.9, roughness: 1, roughnessMap: brushed, bumpMap: brushed, bumpScale: 0.4, envMapIntensity: 0.9 });
      const partMat = new THREE.MeshStandardMaterial({ color: 0xc3c8cf, metalness: 0.95, roughness: 0.34, roughnessMap: brushed, envMapIntensity: 1.0 });
      const beadMat = new THREE.MeshStandardMaterial({ color: 0xd6dade, metalness: 0.95, roughness: 0.28, emissive: 0xff7a1a, emissiveIntensity: 0 });
      const darkMetal = new THREE.MeshStandardMaterial({ color: 0x2c2e33, metalness: 0.8, roughness: 0.5 });
      const benchMat = new THREE.MeshStandardMaterial({ color: 0x232120, metalness: 0.3, roughness: 0.85 });
      const goldColor = new THREE.Color(0xd8b25c);
      const steelColor = new THREE.Color(0xc3c8cf);

      const BENCH_TOP = 0.09;
      // bench + floor
      const bench = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.18, 2.9), benchMat);
      bench.position.set(0, 0, 0); bench.receiveShadow = true; bench.castShadow = true;
      scene.add(bench);
      const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 48), new THREE.MeshStandardMaterial({ color: 0x100e0b, roughness: 0.95 }));
      floor.rotation.x = -Math.PI / 2; floor.position.y = -0.62; floor.receiveShadow = true;
      scene.add(floor);
      for (const [lx, lz] of [[-2, -1.25], [2, -1.25], [-2, 1.25], [2, 1.25]] as [number, number][]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.55, 0.12), darkMetal);
        leg.position.set(lx, -0.36, lz); leg.castShadow = true; scene.add(leg);
      }

      // raw sheet (plain, then holed after cutting)
      const sheetGeo = new THREE.BoxGeometry(3.6, 0.045, 2.2);
      const sheetPlain = new THREE.Mesh(sheetGeo, steelMat);
      sheetPlain.position.set(0, BENCH_TOP + 0.023, 0);
      sheetPlain.castShadow = true; sheetPlain.receiveShadow = true;
      scene.add(sheetPlain);

      const CUT = { x: -0.72, z: -0.05, r: 0.78 };
      const BASECUT = { x: 1.08, z: 0.38, r: 0.34 };
      const sheetShape = new THREE.Shape();
      sheetShape.moveTo(-1.8, -1.1); sheetShape.lineTo(1.8, -1.1); sheetShape.lineTo(1.8, 1.1); sheetShape.lineTo(-1.8, 1.1); sheetShape.closePath();
      const hole1 = new THREE.Path(); hole1.absarc(CUT.x, CUT.z, CUT.r, 0, Math.PI * 2, true);
      const hole2 = new THREE.Path(); hole2.absarc(BASECUT.x, BASECUT.z, BASECUT.r, 0, Math.PI * 2, true);
      sheetShape.holes.push(hole1, hole2);
      const sheetHoled = new THREE.Mesh(new THREE.ExtrudeGeometry(sheetShape, { depth: 0.045, bevelEnabled: false }), steelMat);
      sheetHoled.rotation.x = Math.PI / 2;
      sheetHoled.position.set(0, BENCH_TOP + 0.045, 0);
      sheetHoled.castShadow = true; sheetHoled.receiveShadow = true;
      sheetHoled.visible = false;
      scene.add(sheetHoled);

      // cut-out pieces
      const discGroup = new THREE.Group(); scene.add(discGroup);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(CUT.r, CUT.r, 0.045, 72), partMat);
      disc.castShadow = true; disc.receiveShadow = true;
      discGroup.add(disc);
      const discRim = new THREE.Mesh(new THREE.TorusGeometry(CUT.r - 0.012, 0.02, 12, 96), partMat);
      discRim.rotation.x = Math.PI / 2; discRim.castShadow = true;
      discGroup.add(discRim);
      discGroup.position.set(CUT.x, BENCH_TOP + 0.023, CUT.z);
      discGroup.visible = false;

      const baseGroup = new THREE.Group(); scene.add(baseGroup);
      const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(BASECUT.r, BASECUT.r + 0.02, 0.045, 56), partMat);
      baseDisc.castShadow = true; baseDisc.receiveShadow = true;
      baseGroup.add(baseDisc);
      baseGroup.position.set(BASECUT.x, BENCH_TOP + 0.023, BASECUT.z);
      baseGroup.visible = false;

      // pedestal tube (geometry rebuilt while rolling) + flare + weld beads, in one group
      const tubeGroup = new THREE.Group(); scene.add(tubeGroup);
      const TUBE = { x: 0.98, z: 0.38, h: 0.57, rTop: 0.185, rBot: 0.3 };
      const tubeMat = partMat;
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, TUBE.h, 56, 1, true, Math.PI - 0.4, 0.8), tubeMat);
      tube.material = tubeMat;
      tube.castShadow = true; tube.receiveShadow = true;
      tube.visible = false;
      tubeGroup.add(tube);
      const flare = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.34, 0.09, 56), partMat);
      flare.position.y = -TUBE.h / 2 + 0.045; flare.castShadow = true; flare.visible = false;
      tubeGroup.add(flare);
      const seamBead = new THREE.Mesh(new THREE.CylinderGeometry(TUBE.rTop + 0.006, TUBE.rBot + 0.006, TUBE.h, 10, 1, true, -0.045, 0.09), beadMat);
      seamBead.visible = false;
      tubeGroup.add(seamBead);
      const topBead = new THREE.Mesh(new THREE.TorusGeometry(TUBE.rTop + 0.004, 0.016, 10, 64, 0.01), beadMat);
      topBead.rotation.x = Math.PI / 2; topBead.position.y = TUBE.h / 2 - 0.01; topBead.visible = false;
      tubeGroup.add(topBead);
      tubeGroup.position.set(TUBE.x, BENCH_TOP + TUBE.h / 2 + 0.045, TUBE.z);
      // inner dark disc so the open tube does not look hollow from above
      const tubeCap = new THREE.Mesh(new THREE.CircleGeometry(TUBE.rTop, 40), new THREE.MeshStandardMaterial({ color: 0x17181a, roughness: 0.9 }));
      tubeCap.rotation.x = -Math.PI / 2; tubeCap.position.y = TUBE.h / 2 - 0.02; tubeCap.visible = false;
      tubeGroup.add(tubeCap);

      // laser gantry: bridge beam + moving head + nozzle
      const gantry = new THREE.Group(); scene.add(gantry);
      const bridgeGroup = new THREE.Group(); gantry.add(bridgeGroup);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 2.5), darkMetal);
      bridge.position.y = 0.42; bridge.castShadow = true; bridgeGroup.add(bridge);
      for (const zz of [-1.2, 1.2]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.42, 0.09), darkMetal);
        post.position.set(0, 0.21, zz); bridgeGroup.add(post);
      }
      const head = new THREE.Group(); bridgeGroup.add(head);
      const headBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), new THREE.MeshStandardMaterial({ color: 0x8c1f1f, metalness: 0.4, roughness: 0.45 }));
      headBox.position.y = 0.34; headBox.castShadow = true; head.add(headBox);
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.045, 0.12, 20), darkMetal);
      nozzle.position.y = 0.22; head.add(nozzle);
      const tipGlow = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }));
      tipGlow.position.y = 0.155; head.add(tipGlow);
      gantry.visible = false;

      // cut line (glowing traced circle)
      const cutPts: number[] = [];
      for (let i = 0; i <= 128; i++) {
        const a = (i / 128) * Math.PI * 2;
        cutPts.push(CUT.x + Math.cos(a) * CUT.r, BENCH_TOP + 0.052, CUT.z + Math.sin(a) * CUT.r);
      }
      const cutGeo = new THREE.BufferGeometry();
      cutGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cutPts), 3));
      const cutLine = new THREE.Line(cutGeo, new THREE.LineBasicMaterial({ color: 0xffa63d, transparent: true, opacity: 0.95 }));
      cutLine.visible = false;
      scene.add(cutLine);

      // rollers for forming
      const rollerGroup = new THREE.Group(); scene.add(rollerGroup);
      const rollers: THREE.Mesh[] = [];
      for (const dx of [-0.42, 0.42]) {
        const rol = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 28), darkMetal);
        rol.rotation.x = Math.PI / 2;
        rol.position.set(TUBE.x + dx, BENCH_TOP + 0.12, TUBE.z);
        rol.castShadow = true;
        rollerGroup.add(rol); rollers.push(rol);
      }
      rollerGroup.visible = false;

      // welding torch
      const torch = new THREE.Group(); scene.add(torch);
      const torchBody = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.035, 0.34, 16), new THREE.MeshStandardMaterial({ color: 0x37414d, metalness: 0.6, roughness: 0.4 }));
      torchBody.castShadow = true; torch.add(torchBody);
      const torchTip = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.09, 16), darkMetal);
      torchTip.position.y = -0.2; torchTip.rotation.x = Math.PI; torch.add(torchTip);
      const torchGlow = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 12), new THREE.MeshBasicMaterial({ color: 0xfff1cf }));
      torchGlow.position.y = -0.26; torch.add(torchGlow);
      torch.visible = false;

      // spark pool (laser + welding)
      const SPARKS = 420;
      const sparkPos = new Float32Array(SPARKS * 3);
      const sparkCol = new Float32Array(SPARKS * 3);
      const sparkVel: [number, number, number][] = [];
      const sparkLife = new Float32Array(SPARKS);
      for (let i = 0; i < SPARKS; i++) { sparkVel.push([0, 0, 0]); sparkPos[i * 3 + 1] = -10; }
      const sparkGeo = new THREE.BufferGeometry();
      sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
      sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));
      const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ size: 0.032, vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
      sparks.frustumCulled = false;
      scene.add(sparks);
      let sparkCursor = 0;
      const spawnSparks = (origin: THREE.Vector3, count: number, power: number) => {
        for (let n = 0; n < count; n++) {
          const i = sparkCursor; sparkCursor = (sparkCursor + 1) % SPARKS;
          sparkPos[i * 3] = origin.x; sparkPos[i * 3 + 1] = origin.y; sparkPos[i * 3 + 2] = origin.z;
          const a = Math.random() * Math.PI * 2;
          const sp = (0.3 + Math.random() * 0.9) * power;
          sparkVel[i] = [Math.cos(a) * sp, Math.random() * 1.5 * power + 0.4, Math.sin(a) * sp];
          sparkLife[i] = 0.45 + Math.random() * 0.5;
        }
      };

      // gold dust for the finale
      const DUST = 260;
      const dustPos = new Float32Array(DUST * 3);
      for (let i = 0; i < DUST; i++) {
        const r = 0.6 + Math.random() * 1.9, a = Math.random() * Math.PI * 2;
        dustPos[i * 3] = Math.cos(a) * r;
        dustPos[i * 3 + 1] = BENCH_TOP + Math.random() * 1.5;
        dustPos[i * 3 + 2] = Math.sin(a) * r;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
      const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xe9c95e, size: 0.016, transparent: true, opacity: 0 }));
      dust.frustumCulled = false;
      scene.add(dust);

      // camera keyframes: [time, position, target]
      const CAM: [number, THREE.Vector3, THREE.Vector3][] = [
        [0, new THREE.Vector3(3.6, 2.1, 4.4), new THREE.Vector3(0, 0.3, 0)],
        [3, new THREE.Vector3(2.5, 1.7, 3.3), new THREE.Vector3(-0.4, 0.15, 0)],
        [7, new THREE.Vector3(3.3, 2.15, 3.8), new THREE.Vector3(0.35, 0.28, 0.1)],
        [10.5, new THREE.Vector3(3.3, 1.9, 3.4), new THREE.Vector3(0.65, 0.35, 0.25)],
        [14, new THREE.Vector3(2.6, 1.5, 2.9), new THREE.Vector3(0.4, 0.4, 0.1)],
        [18, new THREE.Vector3(1.4, 1.15, 2.9), new THREE.Vector3(0, 0.45, 0)],
      ];
      const camPos = new THREE.Vector3();
      const camTgt = new THREE.Vector3();
      const applyCamera = (t: number) => {
        let i = 0;
        while (i < CAM.length - 2 && t > CAM[i + 1][0]) i++;
        const [t0, p0, g0] = CAM[i];
        const [t1, p1, g1] = CAM[i + 1];
        const u = smooth(seg(t, t0, t1));
        camPos.lerpVectors(p0, p1, u);
        camTgt.lerpVectors(g0, g1, u);
        // user orbit offsets
        const az = orbitRef.current.az, pol = orbitRef.current.pol;
        const off = camPos.clone().sub(camTgt);
        const sph = new THREE.Spherical().setFromVector3(off);
        sph.theta += az;
        sph.phi = Math.min(Math.PI - 0.25, Math.max(0.35, sph.phi + pol));
        camPos.copy(camTgt).add(new THREE.Vector3().setFromSpherical(sph));
        camera.position.copy(camPos);
        camera.lookAt(camTgt);
      };

      const resize = () => {
        const w = mount.clientWidth, h = mount.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(mount);

      // drag orbit
      let dragging = false, lastX = 0, lastY = 0;
      const el = renderer.domElement;
      const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; lastY = e.clientY; el.setPointerCapture(e.pointerId); };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        orbitRef.current.az -= (e.clientX - lastX) * 0.006;
        orbitRef.current.pol -= (e.clientY - lastY) * 0.004;
        lastX = e.clientX; lastY = e.clientY;
      };
      const up = () => { dragging = false; };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);

      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 });
      io.observe(mount);

      let lastFormKey = -1;
      const clock = new THREE.Clock();
      const tmpV = new THREE.Vector3();
      let raf = 0;
      let lastDisplay = -1;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible || disposed) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        if (playingRef.current) {
          tRef.current = (tRef.current + dt) % DURATION;
        } else {
          clock.getDelta();
        }
        const t = tRef.current;
        if (Math.abs(t - lastDisplay) > 0.08 || (t < lastDisplay && playingRef.current)) {
          lastDisplay = t;
          setDisplayT(t);
        }

        const cutting = seg(t, 3, 7);
        const cutDone = t >= 7;
        const forming = seg(t, 7, 10.5);
        const welding = seg(t, 10.5, 14);
        const pvd = seg(t, 14, 16.2);

        // sheet state
        sheetPlain.visible = !cutDone;
        sheetHoled.visible = cutDone;
        // used sheet slides aside so the finished table presents on clean bench
        const sheetAway = smooth(seg(t, 13.5, 15.5));
        sheetHoled.position.set(lerp(0, -1.05, sheetAway), BENCH_TOP + 0.045, lerp(0, -0.5, sheetAway));
        sheetHoled.rotation.y = -0.12 * sheetAway;
        // sheet intro settle
        const sheetIn = smooth(seg(t, 0, 1.2));
        sheetPlain.position.y = BENCH_TOP + 0.023 + (1 - sheetIn) * 0.35;
        sheetPlain.position.x = (1 - sheetIn) * 0.7;

        // laser gantry + cut line + sparks
        gantry.visible = t > 2.6 && t < 8.2;
        cutLine.visible = t > 3 && t < 10;
        if (gantry.visible) {
          const park = smooth(seg(t, 7, 8.2));
          const ang = cutting * Math.PI * 2;
          const hx = CUT.x + Math.cos(ang) * CUT.r;
          const hz = CUT.z + Math.sin(ang) * CUT.r;
          bridgeGroup.position.x = lerp(hx, 1.9, park);
          head.position.set(0, BENCH_TOP - 0.09, lerp(hz, -1.15, park));
          cutGeo.setDrawRange(0, Math.max(2, Math.floor(129 * cutting)));
          cutLine.material.opacity = t < 7 ? 0.95 : Math.max(0, 0.95 - (t - 7) * 0.4);
          if (t > 3 && t < 7) {
            tmpV.set(hx, BENCH_TOP + 0.06, hz);
            spawnSparks(tmpV, 8, 0.8);
            arcLight.position.copy(tmpV);
            arcLight.intensity = 5 + Math.random() * 5;
            tipGlow.material.color.setHex(Math.random() > 0.5 ? 0xffd9a0 : 0xffb84d);
          } else {
            arcLight.intensity *= 0.8;
          }
        } else {
          arcLight.intensity *= 0.8;
        }

        // disc piece: lift, move aside, finally onto the pedestal
        discGroup.visible = cutDone;
        if (cutDone) {
          const aside = smooth(seg(t, 7.3, 8.6));
          const lift = Math.sin(Math.min(1, seg(t, 7, 7.8)) * Math.PI) * 0.1;
          const asm = smooth(seg(t, 14, 16));
          const x = lerp(lerp(CUT.x, -0.25, aside), 0, asm);
          const z = lerp(lerp(CUT.z, -0.72, aside), 0, asm);
          const y = lerp(BENCH_TOP + 0.023 + lift, BENCH_TOP + TUBE.h + 0.045 + 0.045, asm) + Math.sin(asm * Math.PI) * 0.22;
          discGroup.position.set(x, y, z);
          const rimScale = 0.55 + smooth(seg(t, 8, 10)) * 0.45;
          discRim.scale.set(rimScale, rimScale, 1);
          discGroup.rotation.y = asm * 0.6;
        }

        // base blank: move under the tube
        baseGroup.visible = cutDone;
        if (cutDone) {
          const mv = smooth(seg(t, 8, 9.6));
          const asmB = smooth(seg(t, 14, 15.4));
          baseGroup.position.set(
            lerp(lerp(BASECUT.x, TUBE.x, mv), 0, asmB),
            BENCH_TOP + 0.023 + Math.sin(mv * Math.PI) * 0.06,
            lerp(lerp(BASECUT.z, TUBE.z, mv), 0, asmB),
          );
        }

        // tube forming: flat strip rolls into a tapered tube.
        // The mesh origin is the cylinder axis, so the group is positioned on the
        // interpolated axis: lying-flat axis (strip resting on the bench) -> upright centre.
        tube.visible = t > 6.8;
        tubeCap.visible = t > 6.8;
        let axisX = TUBE.x, axisY = BENCH_TOP + TUBE.h / 2 + 0.045, axisZ = TUBE.z;
        if (tube.visible) {
          const key = Math.round(forming * 200);
          let rBot = lerp(2.6, TUBE.rBot, forming);
          let rTop = lerp(2.6, TUBE.rTop, forming);
          if (key !== lastFormKey) {
            lastFormKey = key;
            const thetaLen = lerp(0.72, Math.PI * 2, smooth(forming));
            const g = new THREE.CylinderGeometry(rTop, rBot, TUBE.h, 56, 1, true, Math.PI - thetaLen / 2, thetaLen);
            tube.geometry.dispose();
            tube.geometry = g;
          }
          const layFlat = 1 - smooth(forming);
          tube.rotation.x = layFlat * Math.PI * 0.46;
          tube.position.set(0, 0, 0);
          const rMid = (rTop + rBot) / 2;
          const off = new THREE.Vector3(0, 0, -rMid).applyEuler(new THREE.Euler(tube.rotation.x, 0, 0));
          const u = smooth(forming);
          axisX = lerp(TUBE.x - off.x, TUBE.x, u);
          axisY = lerp(BENCH_TOP + 0.03 - off.y, BENCH_TOP + TUBE.h / 2 + 0.045, u);
          axisZ = lerp(TUBE.z - off.z, TUBE.z, u);
          tubeCap.position.y = TUBE.h / 2 - 0.02;
          tubeCap.visible = forming > 0.85;
        }
        flare.visible = t > 10.2;
        // tube group slides to centre during assembly
        const asmMove = smooth(seg(t, 14, 16));
        tubeGroup.position.set(lerp(axisX, 0, asmMove), lerp(axisY, BENCH_TOP + TUBE.h / 2 + 0.045, asmMove), lerp(axisZ, 0, asmMove));
        tubeGroup.rotation.y = asmMove * -0.5;

        // rollers during forming
        rollerGroup.visible = t > 6.4 && t < 11;
        if (rollerGroup.visible) {
          const spin = forming * 22;
          rollers[0].rotation.y = spin; rollers[1].rotation.y = -spin;
          const away = smooth(seg(t, 10.2, 11));
          rollerGroup.position.z = -away * 0.9;
          rollerGroup.position.y = away * 0.05;
        }

        // welding torch + seam beads
        torch.visible = t > 10.2 && t < 14.3;
        seamBead.visible = t > 10.6;
        topBead.visible = t > 12.9;
        if (seamBead.visible) {
          const grow = seg(t, 10.6, 12.9);
          seamBead.scale.y = grow;
          seamBead.position.y = -TUBE.h / 2 + (TUBE.h * grow) / 2;
        }
        if (topBead.visible) {
          const arc = Math.max(0.01, seg(t, 12.9, 13.9) * Math.PI * 2);
          const ng = new THREE.TorusGeometry(TUBE.rTop + 0.004, 0.016, 10, 64, arc);
          topBead.geometry.dispose();
          topBead.geometry = ng;
        }
        if (torch.visible) {
          const seamPhase = seg(t, 10.6, 12.9);
          const topPhase = seg(t, 12.9, 13.9);
          const tubeWorldX = tubeGroup.position.x;
          const tubeWorldZ = tubeGroup.position.z;
          // seam faces +z (theta 0); account for group rotation during assembly (torch done before it)
          if (t < 12.9) {
            const wy = BENCH_TOP + 0.045 + seamPhase * TUBE.h;
            const rr = lerp(TUBE.rBot, TUBE.rTop, seamPhase);
            torch.position.set(tubeWorldX + 0.1, wy + 0.18, tubeWorldZ + rr + 0.16);
            torch.rotation.set(0.7, 0, -0.25);
            tmpV.set(tubeWorldX, wy, tubeWorldZ + rr);
          } else {
            const a = topPhase * Math.PI * 2;
            const wy = BENCH_TOP + 0.045 + TUBE.h - 0.01;
            torch.position.set(tubeWorldX + Math.cos(a) * (TUBE.rTop + 0.14), wy + 0.16, tubeWorldZ + Math.sin(a) * (TUBE.rTop + 0.14));
            torch.rotation.set(0.5, -a, 0);
            tmpV.set(tubeWorldX + Math.cos(a) * TUBE.rTop, wy, tubeWorldZ + Math.sin(a) * TUBE.rTop);
          }
          if (t < 13.95) {
            spawnSparks(tmpV, 6, 0.8);
            arcLight.position.copy(tmpV);
            arcLight.intensity = 7 + Math.random() * 8;
            beadMat.emissiveIntensity = 1.4;
          }
        } else {
          arcLight.intensity *= 0.75;
        }
        if (!torch.visible) beadMat.emissiveIntensity = Math.max(0, beadMat.emissiveIntensity - dt * 0.7);

        // PVD finish: steel -> champagne gold, then present
        partMat.color.lerpColors(steelColor, goldColor, smooth(pvd));
        partMat.roughness = lerp(0.34, 0.2, smooth(pvd));
        partMat.envMapIntensity = lerp(1.0, 1.25, smooth(pvd));
        (dust.material as THREE.PointsMaterial).opacity = smooth(seg(t, 14.5, 16.5)) * 0.75;
        dust.rotation.y = t * 0.05;
        key.intensity = 2.4 + Math.sin(smooth(seg(t, 15, 17.5)) * Math.PI) * 1.1;

        // spark physics
        for (let i = 0; i < SPARKS; i++) {
          if (sparkLife[i] <= 0) continue;
          sparkLife[i] -= dt;
          if (sparkLife[i] <= 0) { sparkPos[i * 3 + 1] = -10; sparkCol[i * 3] = sparkCol[i * 3 + 1] = sparkCol[i * 3 + 2] = 0; continue; }
          sparkVel[i][1] -= 3.2 * dt;
          sparkPos[i * 3] += sparkVel[i][0] * dt;
          sparkPos[i * 3 + 1] += sparkVel[i][1] * dt;
          sparkPos[i * 3 + 2] += sparkVel[i][2] * dt;
          if (sparkPos[i * 3 + 1] < BENCH_TOP + 0.01) { sparkPos[i * 3 + 1] = BENCH_TOP + 0.01; sparkVel[i][1] *= -0.35; }
          const f = Math.min(1, sparkLife[i] * 2.4);
          sparkCol[i * 3] = 1.0 * f; sparkCol[i * 3 + 1] = 0.62 * f * f; sparkCol[i * 3 + 2] = 0.18 * f * f * f;
        }
        (sparkGeo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
        (sparkGeo.attributes.color as THREE.BufferAttribute).needsUpdate = true;

        applyCamera(t);
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect(); io.disconnect();
        el.removeEventListener('pointerdown', down);
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up);
        el.removeEventListener('pointercancel', up);
        scene.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (mesh.geometry) mesh.geometry.dispose();
        });
        renderer.dispose();
        if (el.parentElement === mount) mount.removeChild(el);
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);

  const step = stepFor(displayT);
  const jumpTo = (at: number) => { tRef.current = at + 0.01; setDisplayT(at + 0.01); };
  return (
    <div className="fab3d">
      <div ref={mountRef} className="fab3d-stage" aria-label="Realistic 3D fabrication animation. Drag to orbit the camera.">
        <div className="fab3d-phase">
          <span>{String(step + 1).padStart(2, '0')} / 05</span>
          <b>{FAB3_STEPS[step].title}</b>
        </div>
        <div className="fab3d-caption">
          <h3>{FAB3_STEPS[step].title}</h3>
          <p>{FAB3_STEPS[step].body}</p>
        </div>
      </div>
      <div className="fab3d-controls">
        <button type="button" className="fab3d-play" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause animation' : 'Play animation'}>
          {playing ? '❚❚ Pause' : '▶ Play'}
        </button>
        <input
          type="range" min={0} max={DURATION} step={0.05} value={displayT}
          aria-label="Fabrication timeline"
          onChange={(e) => { const v = Number(e.target.value); tRef.current = v; setDisplayT(v); setPlaying(false); }}
        />
        <div className="fab3d-steps" role="group" aria-label="Fabrication steps">
          {FAB3_STEPS.map((s, i) => (
            <button key={s.title} type="button" className={step === i ? 'is-on' : ''} onClick={() => jumpTo(s.at)}>{i + 1}. {s.title}</button>
          ))}
        </div>
        <span className="fab3d-hint">Drag the scene to orbit · Timeline loops</span>
      </div>
    </div>
  );
}
