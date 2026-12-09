"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;

export type CryoModelHandle = {
  /** progress 0..1 — drives explode amount; spin 0..n turns. */
  update: (progress: number) => void;
};

type PartData = { obj: Any; origin: Any; target: Any };

/* A cryo-lit, scroll-driven exploded view. Parts spring apart and the
   whole assembly rotates as `update(progress)` is called from the
   parent's scroll handler. Transparent background so the blueprint
   shows through; realistic metal via a generated room environment. */
const CryoExplodedModel = forwardRef<CryoModelHandle, { src: string }>(
  function CryoExplodedModel({ src }, ref) {
    const mountRef = useRef<HTMLDivElement>(null);
    const explodeTarget = useRef(0);
    const spinTarget = useRef(0);
    const explodeCur = useRef(0);
    const spinCur = useRef(0);
    const partsRef = useRef<PartData[]>([]);
    const modelRef = useRef<Any>(null);
    const [ready, setReady] = useState(false);

    useImperativeHandle(ref, () => ({
      update: (p: number) => {
        explodeTarget.current = Math.min(1, Math.max(0, p));
        spinTarget.current = p * Math.PI * 1.6; // up to ~0.8 turn
      },
    }), []);

    useEffect(() => {
      const el = mountRef.current;
      if (!el) return;
      let alive = true;
      let animFrame = 0;

      (async () => {
        const THREE = await import("three");
        if (!alive) return;
        const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js" as never) as Any;
        const { DRACOLoader } = await import("three/addons/loaders/DRACOLoader.js" as never) as Any;
        const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js" as never) as Any;
        if (!alive || el.clientWidth === 0) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(el.clientWidth, el.clientHeight);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        // Realistic reflections for the metal
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

        // Cool key + cyan rim for the cryo pop
        scene.add(new THREE.AmbientLight(0xdfeeff, 0.9));
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(5, 7, 6); scene.add(key);
        const rim = new THREE.DirectionalLight(0x3aa8ff, 2.6); // electric cyan rim
        rim.position.set(-6, -1, -5); scene.add(rim);
        const fill = new THREE.DirectionalLight(0xbfe4ff, 0.7);
        fill.position.set(0, -6, 4); scene.add(fill);

        const camera = new THREE.PerspectiveCamera(38, el.clientWidth / el.clientHeight, 0.01, 2000);

        const draco = new DRACOLoader();
        draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
        const loader = new GLTFLoader();
        loader.setDRACOLoader(draco);

        loader.load(src, (gltf: Any) => {
          if (!alive) return;
          const model = gltf.scene;
          modelRef.current = model;

          const box = new THREE.Box3().setFromObject(model);
          const center = new THREE.Vector3();
          box.getCenter(center);
          model.position.sub(center);

          const pivot = new THREE.Group();
          pivot.add(model);
          scene.add(pivot);
          modelRef.current = pivot;

          const size = box.getSize(new THREE.Vector3()).length();
          camera.position.set(0, size * 0.1, size * 1.05);
          camera.lookAt(0, 0, 0);

          // find explodable parts
          const hasMesh = (o: Any): boolean => o.isMesh || (o.children ?? []).some(hasMesh);
          const kidsWithMeshes = (o: Any): Any[] => (o.children ?? []).filter(hasMesh);
          let best: Any[] = [];
          let queue: Any[] = [model];
          for (let d = 0; d < 12; d++) {
            const next: Any[] = [];
            for (const n of queue) {
              const k = kidsWithMeshes(n);
              if (k.length > best.length) best = k;
              next.push(...k);
            }
            if (!next.length) break;
            queue = next;
          }
          if (best.length <= 1) {
            const meshes: Any[] = [];
            model.traverse((c: Any) => { if (c.isMesh) meshes.push(c); });
            best = meshes.length > 1 ? meshes : best;
          }

          const sceneCtr = new THREE.Vector3();
          new THREE.Box3().setFromObject(model).getCenter(sceneCtr);
          const explodeFactor = 1.15; // dramatic spread
          partsRef.current = best.map((part: Any, i: number) => {
            const pc = new THREE.Vector3();
            new THREE.Box3().setFromObject(part).getCenter(pc);
            const offset = pc.clone().sub(sceneCtr);
            if (offset.length() < 0.0001) {
              const a = (i / best.length) * Math.PI * 2;
              offset.set(Math.cos(a), (i % 3) - 1, Math.sin(a)).multiplyScalar(size * 0.14);
            }
            return {
              obj: part,
              origin: part.position.clone(),
              target: part.position.clone().add(offset.multiplyScalar(explodeFactor)),
            };
          });

          const animate = () => {
            if (!alive) return;
            animFrame = requestAnimationFrame(animate);
            explodeCur.current += (explodeTarget.current - explodeCur.current) * 0.08;
            spinCur.current += (spinTarget.current - spinCur.current) * 0.08;
            for (const { obj, origin, target } of partsRef.current) {
              obj.position.lerpVectors(origin, target, explodeCur.current);
            }
            if (modelRef.current) modelRef.current.rotation.y = spinCur.current;
            renderer.render(scene, camera);
          };
          animate();
          setReady(true);
        }, undefined, () => {});

        const onResize = () => {
          if (!el) return;
          camera.aspect = el.clientWidth / el.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(el.clientWidth, el.clientHeight);
        };
        window.addEventListener("resize", onResize);

        return () => {
          window.removeEventListener("resize", onResize);
          cancelAnimationFrame(animFrame);
          renderer.dispose();
          pmrem.dispose();
          if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
        };
      })();

      return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [src]);

    return (
      <div className="relative w-full h-full">
        <div ref={mountRef} className="absolute inset-0" />
        {!ready && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-5 h-5 border-2 border-[#0091ff] border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
    );
  },
);

export default CryoExplodedModel;
