import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SITE_CONFIG } from '../data/portfolioData';

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawHexagon(ctx, cx, cy, radius) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    const px = cx + radius * Math.cos(a);
    const py = cy + radius * Math.sin(a);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function makeRoundedShape(w, h, r) {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

function createRoundedPlane(w, h, r) {
  const shape = makeRoundedShape(w, h, r);
  const geo = new THREE.ShapeGeometry(shape, 18);
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + w / 2) / w;
    uv[i * 2 + 1] = (pos.getY(i) + h / 2) / h;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

function createRoundedExtrude(w, h, r, depth, bevel = false) {
  const shape = makeRoundedShape(w, h, r);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel,
    bevelThickness: bevel ? 0.009 : 0,
    bevelSize: bevel ? 0.009 : 0,
    bevelSegments: bevel ? 3 : 1,
    curveSegments: 20,
  });
  geo.center();
  return geo;
}

function createFallbackFrontTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 1120;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e7e2d3';
  ctx.fillRect(0, 0, 800, 1120);
  ctx.fillStyle = '#0d1a33';
  ctx.fillRect(0, 960, 800, 160);
  ctx.fillStyle = '#111b31';
  ctx.font = '900 104px "Space Grotesk", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DEVELOPER', 400, 260);
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 38px "Space Grotesk", Arial, sans-serif';
  ctx.fillText(SITE_CONFIG.lanyardBadgeName, 400, 860);
  ctx.fillText('FULL-STACK WEB', 240, 1052);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Soft off-white editorial reverse side matched 1:1 to ratim-badge-front.png (#f2eee7 → #e9e7de → #e1ded4)
function createBackCardTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 1120;
  const ctx = canvas.getContext('2d');

  // EXACT same soft off-white paper color sampled from the graded front badge!
  const bg = ctx.createLinearGradient(0, 0, 800, 1120);
  bg.addColorStop(0, '#f2eee7');
  bg.addColorStop(0.55, '#ebe8df');
  bg.addColorStop(1, '#e1ded4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 800, 1120);

  // Subtle curved wireframe perspective grid matching front badge texture
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.045)';
  ctx.lineWidth = 1.2;
  for (let i = -4; i <= 14; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 68, 0);
    ctx.quadraticCurveTo(400 + (i - 5) * 48, 560, i * 68, 1120);
    ctx.stroke();
  }
  for (let y = 60; y < 1120; y += 54) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(400, y + (y - 560) * 0.08, 800, y);
    ctx.stroke();
  }

  // Matching punch hole slot
  drawRoundedRect(ctx, 308, 12, 184, 38, 19);
  ctx.fillStyle = '#07090f';
  ctx.fill();
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Top-left dark navy chip matching front JUNIOR badge
  drawRoundedRect(ctx, 48, 42, 186, 46, 6);
  ctx.fillStyle = '#0d1a33';
  ctx.fill();
  ctx.fillStyle = '#f2eee7';
  ctx.font = '800 24px "Space Grotesk", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PASS • 2026', 141, 74);

  // Top-right matching </> hexagon badge identical to front card
  drawHexagon(ctx, 718, 65, 32);
  ctx.fillStyle = '#0d1a33';
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.fillStyle = '#7dd3fc';
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('</>', 718, 73);

  // Wireframe node frame mirroring front DEVELOPER border
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 48, 128, 704, 412, 8);
  ctx.stroke();

  [
    [48, 128],
    [752, 128],
    [48, 540],
    [752, 540],
    [400, 128],
    [400, 540],
  ].forEach(([nx, ny]) => {
    ctx.beginPath();
    ctx.arc(nx, ny, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = '#2563eb';
    ctx.fill();
  });

  ctx.beginPath();
  ctx.moveTo(234, 65);
  ctx.lineTo(400, 65);
  ctx.lineTo(400, 128);
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.28)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Crisp center emblem ring + bold R monogram
  ctx.beginPath();
  ctx.arc(400, 272, 86, 0, Math.PI * 2);
  ctx.fillStyle = '#eff6ff';
  ctx.fill();
  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 4.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(400, 272, 102, -0.5, 2.3);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 84px "Space Grotesk", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('R', 400, 300);

  // Full name in crisp deep navy
  ctx.fillStyle = '#0f172a';
  ctx.font = '800 44px "Space Grotesk", Arial, sans-serif';
  ctx.fillText('SHARIFUL ISLAM RATIM', 400, 442);

  drawRoundedRect(ctx, 178, 466, 444, 44, 22);
  ctx.fillStyle = '#2563eb';
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.fillText('FULL-STACK WEB DEVELOPER', 400, 495);

  // Clean soft off-white info card matching front paper family
  drawRoundedRect(ctx, 48, 574, 704, 168, 14);
  ctx.fillStyle = '#f8f6f2';
  ctx.fill();
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const specs = [
    ['STACK', 'React  •  Three.js  •  JS  •  Node'],
    ['FOCUS', 'Web Development  &  Interactive 3D'],
    ['CONTACT', `${SITE_CONFIG.email}  •  Dhaka, BD`],
  ];
  specs.forEach(([label, val], idx) => {
    const sy = 620 + idx * 48;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#2563eb';
    ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText(label, 84, sy);
    ctx.fillStyle = '#0f172a';
    ctx.font = '600 21px "Inter", Arial, sans-serif';
    ctx.fillText(val, 210, sy);
    if (idx < 2) {
      ctx.beginPath();
      ctx.moveTo(84, sy + 18);
      ctx.lineTo(716, sy + 18);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  });

  // Crisp bordered QR card matched to front off-white family
  drawRoundedRect(ctx, 48, 774, 178, 178, 16);
  ctx.fillStyle = '#f8f6f2';
  ctx.fill();
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#0f172a';
  const qrOriginX = 68;
  const qrOriginY = 794;
  const qrCells = 11;
  const cellSz = 138 / qrCells;
  for (let r = 0; r < qrCells; r++) {
    for (let c = 0; c < qrCells; c++) {
      const finder =
        (r < 3 && c < 3) || (r < 3 && c >= qrCells - 3) || (r >= qrCells - 3 && c < 3);
      const pattern = (r * 13 + c * 7 + (r ^ c)) % 3 === 0;
      if (finder || pattern) {
        ctx.fillRect(
          qrOriginX + c * cellSz + 0.5,
          qrOriginY + r * cellSz + 0.5,
          cellSz - 1,
          cellSz - 1
        );
      }
    }
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#0f172a';
  ctx.font = '800 22px "Space Grotesk", Arial, sans-serif';
  ctx.fillText('VERIFIED CREATOR ID', 262, 816);
  ctx.fillStyle = '#475569';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText('ID: SIR-DEV-2026-BD', 262, 848);

  let bx = 262;
  ctx.fillStyle = '#0f172a';
  for (let i = 0; i < 48; i++) {
    const bw = i % 5 === 0 ? 7 : i % 2 === 0 ? 3 : 4;
    if (bx + bw > 748) break;
    ctx.fillRect(bx, 874, bw, 58);
    bx += bw + (i % 3 === 0 ? 6 : 4);
  }
  ctx.fillStyle = '#2563eb';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText('ratim.dev  •  github.com/ratimdev', 262, 954);

  // Clean bright white footer band with hairline divider & bold navy branding (100% white look!)
  ctx.beginPath();
  ctx.moveTo(48, 994);
  ctx.lineTo(752, 994);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.16)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.textAlign = 'left';
  ctx.font = '900 50px "Space Grotesk", Arial, sans-serif';
  ctx.fillText('RATIM.DEV', 48, 1068);

  ctx.textAlign = 'right';
  ctx.font = '700 19px "Inter", Arial, sans-serif';
  ctx.fillStyle = '#2563eb';
  ctx.fillText('CRAFTING DIGITAL', 752, 1044);
  ctx.fillText('SOLUTIONS', 752, 1070);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createStrapTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Matte woven dark charcoal fabric matching alfari.my.id lanyard strap
  ctx.fillStyle = '#181a20';
  ctx.fillRect(0, 0, 256, 1024);

  // Subtle diagonal fabric weave texture
  ctx.fillStyle = 'rgba(255,255,255,0.032)';
  for (let y = 0; y < 1024; y += 6) {
    ctx.fillRect(0, y, 256, 2);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  for (let x = 0; x < 256; x += 10) {
    ctx.fillRect(x, 0, 1.5, 1024);
  }

  // Subtle stitched edge border (not thick white rails)
  ctx.fillStyle = 'rgba(255,255,255,0.065)';
  ctx.fillRect(10, 0, 2, 1024);
  ctx.fillRect(244, 0, 2, 1024);

  // Clean alfari.my.id-style white monogram mark + name printed vertically down the slim strap
  for (let y = 256; y < 1024; y += 512) {
    ctx.save();
    ctx.translate(128, y);
    ctx.rotate(Math.PI / 2);

    ctx.beginPath();
    ctx.arc(-136, 0, 22, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.92)';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.fillStyle = 'rgba(248, 250, 252, 0.95)';
    ctx.font = '700 22px "Inter", "Space Grotesk", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('R', -136, 1);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '700 32px "Inter", "Space Grotesk", Arial, sans-serif';
    ctx.fillText(SITE_CONFIG.lanyardBrandText, -96, 1);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

const STRAP_SEGMENTS = 32;
function createDynamicStrapGeometry() {
  const vertCount = (STRAP_SEGMENTS + 1) * 2;
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices = [];

  for (let i = 0; i <= STRAP_SEGMENTS; i++) {
    const t = i / STRAP_SEGMENTS;
    uvs[i * 4] = 0;
    uvs[i * 4 + 1] = 1 - t;
    uvs[i * 4 + 2] = 1;
    uvs[i * 4 + 3] = 1 - t;

    normals[i * 6] = 0;
    normals[i * 6 + 1] = 0;
    normals[i * 6 + 2] = 1;
    normals[i * 6 + 3] = 0;
    normals[i * 6 + 4] = 0;
    normals[i * 6 + 5] = 1;

    if (i < STRAP_SEGMENTS) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export function Lanyard3D({ introReady = true }) {
  const mountRef = useRef(null);
  const introReadyRef = useRef(introReady);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    introReadyRef.current = introReady;
  }, [introReady]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(0, 0, 8.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    // Preserve exact rich photographic colors & deep navy contrast of the uploaded ID badge!
    renderer.toneMapping = THREE.NoToneMapping;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Procedural Studio Softbox Environment Map so brushed chrome clasp/ring GLEAM bright silver (NOT black!)
    const envCanvas = document.createElement('canvas');
    envCanvas.width = 256;
    envCanvas.height = 128;
    const ectx = envCanvas.getContext('2d');
    const eGrad = ectx.createLinearGradient(0, 0, 0, 128);
    eGrad.addColorStop(0, '#f8fafc');
    eGrad.addColorStop(0.45, '#cbd5e1');
    eGrad.addColorStop(0.65, '#94a3b8');
    eGrad.addColorStop(1, '#e2e8f0');
    ectx.fillStyle = eGrad;
    ectx.fillRect(0, 0, 256, 128);
    ectx.fillStyle = '#ffffff';
    ectx.fillRect(28, 14, 72, 34);
    ectx.fillRect(150, 20, 80, 38);
    ectx.fillRect(88, 86, 84, 24);
    const envTex = new THREE.CanvasTexture(envCanvas);
    envTex.mapping = THREE.EquirectangularReflectionMapping;
    envTex.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const studioEnv = pmrem.fromEquirectangular(envTex).texture;
    scene.environment = studioEnv;
    envTex.dispose();
    pmrem.dispose();

    // Symmetric bright front + back studio lighting so BOTH faces & chrome shine crisp white/silver!
    scene.add(new THREE.AmbientLight(0xffffff, 1.35));

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.72);
    keyLight.position.set(2.8, 3.8, 6.2);
    scene.add(keyLight);

    // Dedicated rear key light so the white back card shines bright & crisp (never dark/grey!)
    const backKeyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    backKeyLight.position.set(-2.2, 3.2, -6.2);
    scene.add(backKeyLight);

    const fillLight = new THREE.DirectionalLight(0xf1f5f9, 0.35);
    fillLight.position.set(-4.0, 1.5, 3.6);
    scene.add(fillLight);

    const metalRimLight = new THREE.PointLight(0xffffff, 1.1, 14);
    metalRimLight.position.set(1.8, 1.8, 2.8);
    scene.add(metalRimLight);

    const fallbackFrontTex = createFallbackFrontTexture();
    let activeFrontTex = fallbackFrontTex;
    let activeBackTex = createBackCardTexture();
    let activeStrapTex = createStrapTexture();

    if (SITE_CONFIG.lanyardPhotoUrl) {
      const loader = new THREE.TextureLoader();
      loader.load(SITE_CONFIG.lanyardPhotoUrl, (loadedTex) => {
        loadedTex.colorSpace = THREE.SRGBColorSpace;
        loadedTex.anisotropy = 8;
        loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTex.magFilter = THREE.LinearFilter;
        frontMat.map = loadedTex;
        frontMat.needsUpdate = true;
        activeFrontTex = loadedTex;
      });
    }

    // Exact alfari.my.id visual card proportions (~266×372px beveled frameless PVC card) + SLIM woven strap
    const cardW = 1.48;
    const cardH = 2.072; // exact 5:7 ratio matching 800:1120 uploaded badge
    const cardCenterOffset = -1.26;
    const strapWidth = 0.21;

    const strapGeo = createDynamicStrapGeometry();
    const strapMat = new THREE.MeshStandardMaterial({
      map: activeStrapTex,
      roughness: 0.86,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    const strapMesh = new THREE.Mesh(strapGeo, strapMat);
    strapMesh.frustumCulled = false;
    scene.add(strapMesh);

    const badgeAssembly = new THREE.Group();
    scene.add(badgeAssembly);

    // Sleek card.glb-style brushed-chrome strap buckle, tapered clip, swivel barrel & split ring
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe5e9f0,
      metalness: 0.92,
      roughness: 0.18,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.84,
      roughness: 0.3,
    });

    // Flat rectangular strap clamp snugly wrapping the slim woven band
    const strapClamp = new THREE.Mesh(
      createRoundedExtrude(0.255, 0.145, 0.025, 0.072, true),
      chromeMat
    );
    strapClamp.position.set(0, 0.04, 0);
    badgeAssembly.add(strapClamp);

    const clampGroove = new THREE.Mesh(new THREE.BoxGeometry(0.265, 0.018, 0.092), darkMetalMat);
    clampGroove.position.set(0, 0.06, 0);
    badgeAssembly.add(clampGroove);

    // Tapered metallic loop + swivel pin
    const swivelNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.042, 0.115, 20),
      chromeMat
    );
    swivelNeck.position.set(0, -0.075, 0);
    badgeAssembly.add(swivelNeck);

    // Crisp silver ring dropping directly into the card's top punch slot (zero gap)
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.1, 0.018, 16, 36),
      chromeMat
    );
    outerRing.position.set(0, -0.19, 0);
    outerRing.rotation.y = Math.PI / 8;
    badgeAssembly.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.05, 0.012, 12, 24),
      chromeMat
    );
    innerRing.position.set(0, -0.125, 0);
    innerRing.rotation.x = Math.PI / 2;
    badgeAssembly.add(innerRing);

    // Soft off-white beveled PVC ID card slab matching exact front/back paper hex (#ebe8df)
    const outerW = cardW;
    const outerH = cardH;
    const sleeveGeo = createRoundedExtrude(cardW, cardH, 0.062, 0.028, true);
    const sleeveMat = new THREE.MeshStandardMaterial({
      color: 0xebe8df,
      roughness: 0.28,
      metalness: 0.04,
    });
    const sleeveBody = new THREE.Mesh(sleeveGeo, sleeveMat);
    sleeveBody.position.set(0, cardCenterOffset, 0);
    badgeAssembly.add(sleeveBody);

    // Matching inner laminate core
    const coreGeo = createRoundedExtrude(cardW - 0.008, cardH - 0.008, 0.056, 0.032, false);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xece9e1,
      roughness: 0.34,
      metalness: 0.0,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, cardCenterOffset, 0);
    badgeAssembly.add(coreMesh);

    // Bright crisp full-bleed Front Face (exact uploaded SHARIFUL ISLAM RATIM card — true photographic brightness!)
    const faceGeo = createRoundedPlane(cardW - 0.006, cardH - 0.006, 0.054);
    const frontMat = new THREE.MeshBasicMaterial({
      map: activeFrontTex,
      color: 0xffffff,
    });
    const frontFace = new THREE.Mesh(faceGeo, frontMat);
    frontFace.position.set(0, cardCenterOffset, 0.024);
    badgeAssembly.add(frontFace);

    // Bright pure-white crisp Back Face (zero shadow dimming, razor-sharp typography!)
    const backMat = new THREE.MeshBasicMaterial({
      map: activeBackTex,
      color: 0xffffff,
    });
    const backFace = new THREE.Mesh(faceGeo, backMat);
    backFace.position.set(0, cardCenterOffset, -0.024);
    backFace.rotation.y = Math.PI;
    badgeAssembly.add(backFace);

    // Double-sided 3D grab hitbox so dragging & clicking works 100% on FRONT, BACK, and every angle!
    const hitGeo = new THREE.BoxGeometry(outerW + 0.36, outerH + 0.45, 0.28);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide });
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.position.set(0, cardCenterOffset + 0.1, 0);
    badgeAssembly.add(hitMesh);

    const layout = {
      isMobile: false,
      halfW: 4.0,
      halfH: 2.5,
      anchorX: 1.81,
      anchorY: 3.22,
      restX: 1.81,
      restY: 1.0,
    };

    function updateLayout() {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      layout.isMobile = w < 768;

      camera.aspect = w / Math.max(h, 1);
      camera.position.z = layout.isMobile ? 10.6 : 8.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const fovRad = (camera.fov * Math.PI) / 180;
      layout.halfH = Math.tan(fovRad / 2) * camera.position.z;
      layout.halfW = layout.halfH * camera.aspect;

      if (layout.isMobile) {
        layout.anchorX = 0;
        layout.anchorY = layout.halfH + 0.55;
        layout.restX = 0;
        layout.restY = layout.halfH - 1.08;
      } else {
        // Exact alfari.my.id horizontal anchor (~72.6% from left edge)
        const targetX = layout.halfW * 0.452;
        layout.anchorX = targetX;
        layout.anchorY = layout.halfH + 0.72;
        layout.restX = targetX;
        // Sleek longer woven strap (0% → ~30% height) + exact balanced badge (34% → 79%)
        layout.restY = layout.halfH - 1.5;
      }
    }
    updateLayout();

    const state = {
      angleZ: -0.02,
      velZ: 0,
      angleY: -0.18,
      velY: 0,
      angleX: 0.02,
      velX: 0,
      flipped: false,
      dragging: false,
      grabOffsetX: 0,
      grabOffsetY: 0,
      targetX: layout.restX,
      targetY: layout.restY,
      hoverX: 0,
      hoverY: 0,
      lastClientX: 0,
      lastClientY: 0,
      lastDragVelX: 0,
      lastDragVelY: 0,
    };

    // Real 4-node Verlet rope chain (matches alfari.my.id Rapier rope lanyard physics!)
    // Nodes: [0]=fixed ceiling anchor, [1]=j1, [2]=j2, [3]=j3 (card clamp mount)
    const ROPE_NODES = 4;
    let ropeSegLen = (layout.anchorY - layout.restY) / (ROPE_NODES - 1);
    const nodes = Array.from({ length: ROPE_NODES }, (_, i) => {
      const y = layout.anchorY - i * ropeSegLen;
      return {
        x: layout.anchorX,
        y,
        z: 0,
        oldX: layout.anchorX,
        oldY: y,
        oldZ: 0,
      };
    });
    // Initialize card swung far off to the RIGHT side so it sweeps smoothly in when the website opens!
    function parkOnRightEdge() {
      const spreadX = layout.isMobile ? 0.58 : 0.72;
      const dropY = layout.isMobile ? 0.22 : 0.14;
      for (let i = 1; i < ROPE_NODES; i++) {
        nodes[i].x = layout.anchorX + ropeSegLen * i * spreadX + (i === 3 ? 0.65 : 0);
        nodes[i].y = layout.anchorY - ropeSegLen * i * dropY - (i === 3 ? 0.12 : 0);
        nodes[i].z = 0;
        nodes[i].oldX = nodes[i].x;
        nodes[i].oldY = nodes[i].y;
        nodes[i].oldZ = 0;
      }
      state.angleZ = 0.72;
      state.velZ = 0;
      state.angleY = -0.28;
      state.velY = 0;
    }
    let hasLaunched = false;
    parkOnRightEdge();

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const intersectPt = new THREE.Vector3();

    function getWorldPoint(clientX, clientY) {
      const rect = container.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      raycaster.ray.intersectPlane(dragPlane, intersectPt);
      return { x: intersectPt.x, y: intersectPt.y };
    }

    function hitsBadge(clientX, clientY) {
      const rect = container.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      return raycaster.intersectObject(hitMesh, false).length > 0;
    }

    function toggleFlip() {
      state.flipped = !state.flipped;
      state.velY += state.flipped ? 6.8 : -6.8;
      // Subtle flick impulse on j3 so the flip feels physically alive
      nodes[3].oldX -= state.flipped ? -0.045 : 0.045;
      nodes[2].oldX -= state.flipped ? -0.02 : 0.02;
    }

    let downX = 0;
    let downY = 0;
    let movedDist = 0;

    const onPointerDown = (e) => {
      if (e.target?.closest?.('button, a, input, textarea, nav, header')) return;
      if (!hitsBadge(e.clientX, e.clientY)) return;
      const wp = getWorldPoint(e.clientX, e.clientY);
      state.dragging = true;
      downX = e.clientX;
      downY = e.clientY;
      movedDist = 0;
      state.grabOffsetX = nodes[3].x - wp.x;
      state.grabOffsetY = nodes[3].y - wp.y;
      state.targetX = nodes[3].x;
      state.targetY = nodes[3].y;
      state.lastClientX = e.clientX;
      state.lastClientY = e.clientY;
      state.lastDragVelX = 0;
      state.lastDragVelY = 0;
      document.body.style.cursor = 'grabbing';
      e.preventDefault();
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        state.hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        state.hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }

      if (!state.dragging) {
        const overInteractive = Boolean(
          e.target?.closest?.('button, a, input, textarea, nav, header')
        );
        const over =
          !overInteractive &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom &&
          hitsBadge(e.clientX, e.clientY);
        document.body.style.cursor = over ? 'grab' : '';
        return;
      }

      movedDist = Math.max(movedDist, Math.hypot(e.clientX - downX, e.clientY - downY));

      const wp = getWorldPoint(e.clientX, e.clientY);
      const maxX = layout.halfW - 0.28;
      const minY = -layout.halfH + 0.52;
      const maxY = layout.halfH - 0.08;
      state.targetX = Math.max(-maxX, Math.min(maxX, wp.x + state.grabOffsetX));
      state.targetY = Math.max(minY, Math.min(maxY, wp.y + state.grabOffsetY));

      const dx = e.clientX - state.lastClientX;
      const dy = e.clientY - state.lastClientY;
      state.lastClientX = e.clientX;
      state.lastClientY = e.clientY;
      state.lastDragVelX = dx;
      state.lastDragVelY = dy;
      state.velY = Math.max(-4.5, Math.min(4.5, state.velY + dx * 0.008));
    };

    const onPointerUp = () => {
      if (!state.dragging) return;
      state.dragging = false;
      // Clean click/tap on the card flips it to the white back side (and back again!)
      if (movedDist < 7) {
        toggleFlip();
      } else {
        // Inject real fling impulse into the rope head node so releasing whips & springs naturally!
        nodes[3].oldX = nodes[3].x - Math.max(-0.26, Math.min(0.26, state.lastDragVelX * 0.008));
        nodes[3].oldY = nodes[3].y + Math.max(-0.2, Math.min(0.2, state.lastDragVelY * 0.008));
      }
      document.body.style.cursor = 'grab';
    };

    const onResize = () => {
      updateLayout();
      ropeSegLen = (layout.anchorY - layout.restY) / (ROPE_NODES - 1);
      nodes[0].x = layout.anchorX;
      nodes[0].y = layout.anchorY;
      nodes[0].oldX = layout.anchorX;
      nodes[0].oldY = layout.anchorY;
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: false });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('resize', onResize);

    // Smooth Catmull-Rom 3D curve through the 4 Verlet rope nodes (exact alfari.my.id band curve!)
    const curvePts = nodes.map((n) => new THREE.Vector3(n.x, n.y, n.z));
    const catmull = new THREE.CatmullRomCurve3(curvePts, false, 'centripetal', 0.5);
    const pt = new THREE.Vector3();
    const tang = new THREE.Vector3();
    const side = new THREE.Vector3();
    const camDir = new THREE.Vector3(0, 0, 1);

    function updateStrapMesh() {
      const posAttr = strapGeo.attributes.position;
      const uvAttr = strapGeo.attributes.uv;

      // Feed live Verlet chain points into Catmull-Rom spline
      curvePts[0].set(nodes[0].x, nodes[0].y, nodes[0].z);
      curvePts[1].set(nodes[1].x, nodes[1].y, nodes[1].z);
      curvePts[2].set(nodes[2].x, nodes[2].y, nodes[2].z);
      curvePts[3].set(nodes[3].x, nodes[3].y + 0.08, nodes[3].z);

      // Fixed UV scale so Shariful Ratim name NEVER stretches or distorts!
      const uvRepeat = 1.02;

      for (let i = 0; i <= STRAP_SEGMENTS; i++) {
        const t = i / STRAP_SEGMENTS;
        catmull.getPoint(t, pt);
        catmull.getTangent(t, tang).normalize();
        side.crossVectors(camDir, tang).normalize();

        // Wrap yaw strictly to [-π, +π] so the strap twists AT MOST ONE single 180° turn — only when turned to the back!
        const wrappedYaw =
          ((((state.angleY + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
        const absY = Math.abs(wrappedYaw);
        const twistFade = absY <= 0.28 ? 0 : Math.min(1, (absY - 0.28) / 0.62);
        const twistTotal = -wrappedYaw * twistFade;
        const smoothT = t * t * (3 - 2 * t);
        side.applyAxisAngle(tang, twistTotal * smoothT);
        const effHalfW = strapWidth * 0.5;

        posAttr.setXYZ(
          i * 2,
          pt.x - side.x * effHalfW,
          pt.y - side.y * effHalfW,
          pt.z - side.z * effHalfW
        );
        posAttr.setXYZ(
          i * 2 + 1,
          pt.x + side.x * effHalfW,
          pt.y + side.y * effHalfW,
          pt.z + side.z * effHalfW
        );

        uvAttr.setXY(i * 2, 0, (1 - t) * uvRepeat);
        uvAttr.setXY(i * 2 + 1, 1, (1 - t) * uvRepeat);
      }

      posAttr.needsUpdate = true;
      uvAttr.needsUpdate = true;
      strapGeo.computeVertexNormals();
    }

    let disposed = false;
    document.fonts?.ready?.then(() => {
      if (disposed) return;
      const freshBack = createBackCardTexture();
      const freshStrap = createStrapTexture();
      backMat.map = freshBack;
      backMat.needsUpdate = true;
      strapMat.map = freshStrap;
      strapMat.needsUpdate = true;
      activeBackTex.dispose();
      activeStrapTex.dispose();
      activeBackTex = freshBack;
      activeStrapTex = freshStrap;
    });

    let animId = 0;
    let prevTime = performance.now();
    const startTime = prevTime;

    function animate(now) {
      const dt = Math.min((now - prevTime) / 1000, 0.032);
      prevTime = now;
      const elapsed = (now - startTime) / 1000;
      const dt2 = dt * dt;

      // 1. Pin ceiling anchor firmly
      nodes[0].x = layout.anchorX;
      nodes[0].y = layout.anchorY;
      nodes[0].z = 0;

      // Wait off-screen on the RIGHT until preloader lifts, then sweep dramatically in from the right!
      if (!introReadyRef.current) {
        parkOnRightEdge();
        badgeAssembly.position.set(nodes[3].x, nodes[3].y, nodes[3].z);
        badgeAssembly.rotation.set(state.angleX, state.angleY, state.angleZ);
        updateStrapMesh();
        renderer.render(scene, camera);
        animId = requestAnimationFrame(animate);
        return;
      }

      if (!hasLaunched) {
        hasLaunched = true;
        // Release from the right edge with a subtle leftward swing impulse so the entrance feels silky & alive
        nodes[3].oldX = nodes[3].x + 0.055;
        nodes[2].oldX = nodes[2].x + 0.025;
      }

      // 2. Verlet integration with real downward gravity + gentle ambient breeze + bouncy low damping
      const damping = state.dragging ? 0.96 : 0.985;
      const breezeX = Math.sin(elapsed * 0.95) * 0.28 + state.hoverX * 0.12;
      const gravity = -24;

      for (let i = 1; i < ROPE_NODES; i++) {
        const n = nodes[i];
        if (state.dragging && i === 3) {
          // Smoothly track cursor with elastic spring feel so dragging feels effortless & never sticks!
          const nx = n.x + (state.targetX - n.x) * Math.min(1, dt * 18);
          const ny = n.y + (state.targetY - n.y) * Math.min(1, dt * 18);
          n.oldX = n.x;
          n.oldY = n.y;
          n.oldZ = n.z;
          n.x = nx;
          n.y = ny;
          n.z = 0;
          continue;
        }
        const vx = (n.x - n.oldX) * damping;
        const vy = (n.y - n.oldY) * damping;
        const vz = (n.z - n.oldZ) * 0.92;
        n.oldX = n.x;
        n.oldY = n.y;
        n.oldZ = n.z;
        const massGravity = i === 3 ? gravity * 1.45 : gravity * 0.65;
        n.x += vx + breezeX * dt2 * (i === 3 ? 1.8 : 0.8);
        n.y += vy + massGravity * dt2;
        n.z += vz;
      }

      // 3. Relax rope distance constraints (8 iterations = silky taut non-stretching rope with springy whip!)
      const iters = 8;
      for (let k = 0; k < iters; k++) {
        nodes[0].x = layout.anchorX;
        nodes[0].y = layout.anchorY;
        nodes[0].z = 0;

        for (let i = 0; i < ROPE_NODES - 1; i++) {
          const a = nodes[i];
          const b = nodes[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dz = b.z - a.z;
          const dist = Math.hypot(dx, dy, dz) || 0.0001;
          const diff = (dist - ropeSegLen) / dist;

          // If dragging, keep node[3] near cursor while j1/j2 curve naturally along the pull
          const aFixed = i === 0;
          const bFixed = state.dragging && i + 1 === 3;

          if (aFixed && bFixed) {
            // Soft elastic spring tension only when stretched far past full rope length
            continue;
          } else if (aFixed) {
            b.x -= dx * diff;
            b.y -= dy * diff;
            b.z -= dz * diff;
          } else if (bFixed) {
            a.x += dx * diff;
            a.y += dy * diff;
            a.z += dz * diff;
          } else {
            // Weight node[3] heavier (real metal clip + ID card hangs down!)
            const wa = i === 2 ? 0.65 : 0.5;
            const wb = 1 - wa;
            a.x += dx * diff * wa;
            a.y += dy * diff * wa;
            a.z += dz * diff * wa;
            b.x -= dx * diff * wb;
            b.y -= dy * diff * wb;
            b.z -= dz * diff * wb;
          }
        }
      }

      // When NOT dragging, add a subtle restorative pull only if the card ends up off-center horizontally
      if (!state.dragging) {
        const cardVx = (nodes[3].x - nodes[3].oldX) / Math.max(dt, 0.008);
        const strapDx = nodes[3].x - nodes[2].x;
        const strapDy = nodes[3].y - nodes[2].y;
        const strapAngle = Math.atan2(strapDx, -strapDy);

        // Card lags behind the lower strap segment angle -> juicy springy swing!
        const targetZ = Math.max(-0.85, Math.min(0.85, strapAngle * 0.95 - cardVx * 0.04));
        state.velZ += (targetZ - state.angleZ) * 32 * dt;
        state.velZ *= Math.pow(0.16, dt);
        state.angleZ += state.velZ * dt;

        // Smooth front/back yaw + playful spring wobble from sideways speed
        const baseYaw = state.flipped ? Math.PI + 0.14 : -0.18;
        const targetY =
          baseYaw +
          Math.sin(elapsed * 0.7) * 0.06 +
          state.hoverX * 0.2 +
          cardVx * 0.08;
        const diffY = ((targetY - state.angleY + Math.PI) % (Math.PI * 2)) - Math.PI;
        const shortestY = diffY < -Math.PI ? diffY + Math.PI * 2 : diffY;
        state.velY += shortestY * 14 * dt;
        state.velY *= Math.pow(0.2, dt);
        state.angleY += state.velY * dt;

        const targetX = state.hoverY * -0.05;
        state.velX += (targetX - state.angleX) * 14 * dt;
        state.velX *= Math.pow(0.2, dt);
        state.angleX += state.velX * dt;
      } else {
        const dragDx = nodes[3].x - nodes[3].oldX;
        const strapDx = nodes[3].x - nodes[2].x;
        const strapDy = nodes[3].y - nodes[2].y;
        const strapAngle = Math.atan2(strapDx, -strapDy);
        const targetZ = Math.max(-0.85, Math.min(0.85, strapAngle * 0.72 - dragDx * 2.2));
        state.angleZ += (targetZ - state.angleZ) * Math.min(1, dt * 16);
        state.velZ = 0;

        state.angleY += state.velY * dt;
        state.velY *= Math.pow(0.1, dt);
        state.angleX += ((nodes[3].oldY - nodes[3].y) * 1.4 - state.angleX) * Math.min(1, dt * 10);
      }

      badgeAssembly.position.set(nodes[3].x, nodes[3].y, nodes[3].z);
      badgeAssembly.rotation.set(state.angleX, state.angleY, state.angleZ);
      updateStrapMesh();

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      document.body.style.cursor = '';
      cancelAnimationFrame(animId);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onResize);
      fallbackFrontTex.dispose();
      if (activeFrontTex && activeFrontTex !== fallbackFrontTex) activeFrontTex.dispose();
      activeBackTex.dispose();
      activeStrapTex.dispose();
      strapGeo.dispose();
      sleeveGeo.dispose();
      coreGeo.dispose();
      faceGeo.dispose();
      hitGeo.dispose();
      studioEnv.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglError) {
    return (
      <div
        className="lanyard-full-stage"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingRight: '14%',
        }}
      >
        <img
          src={SITE_CONFIG.lanyardPhotoUrl}
          alt={SITE_CONFIG.lanyardBadgeName}
          style={{ width: 220, borderRadius: 14, boxShadow: '0 24px 60px rgba(0,0,0,0.6)' }}
        />
      </div>
    );
  }

  return (
    <div className="lanyard-full-stage" role="region" aria-label="Interactive 3D Lanyard">
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
