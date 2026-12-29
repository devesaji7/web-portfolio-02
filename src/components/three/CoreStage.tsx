import { useStage, type StageSetup } from "./useStage";

function setupFor(brand: string, accent: string): StageSetup {
  return async (three, renderer) => {
    const scene = new three.Scene();
    const camera = new three.PerspectiveCamera(32, 1, 0.1, 60);
    renderer.toneMapping = three.ACESFilmicToneMapping;
    scene.add(new three.HemisphereLight(0xffffff, 0x5a6b72, 2));
    const sun = new three.DirectionalLight(0xffffff, 2.6);
    sun.position.set(4, 7, 5);
    scene.add(sun);
    const mat = (color: string | number, roughness = 0.35, metalness = 0.25) => new three.MeshStandardMaterial({ color, roughness, metalness });
    const white = mat(0xf2f3f0);
    const dark = mat(brand, 0.3, 0.35);
    const hot = mat(accent, 0.4, 0.1);
    const steel = mat(0x9aa3a8, 0.25, 0.8);

    const rig = new three.Group();
    scene.add(rig);
    const disc = (radius: number, height: number, y: number, material: import("three").Material) => {
      const mesh = new three.Mesh(new three.CylinderGeometry(radius, radius, height, 48), material);
      mesh.position.y = y;
      rig.add(mesh);
      return mesh;
    };
    disc(2.1, 0.22, -0.9, white);
    disc(1.75, 0.16, -0.7, dark);
    disc(0.9, 0.5, -0.38, steel);
    disc(0.72, 0.8, 0.25, white);
    disc(0.78, 0.14, 0.72, dark);
    disc(0.42, 0.35, 0.94, steel);
    disc(0.3, 0.12, 1.17, hot);

    const rotor = new three.Group();
    rig.add(rotor);
    const blade = new three.CapsuleGeometry(0.11, 0.42, 4, 10);
    for (let i = 0; i < 20; i += 1) {
      const angle = (i / 20) * Math.PI * 2;
      const mesh = new three.Mesh(blade, i % 5 === 0 ? hot : white);
      mesh.position.set(Math.cos(angle) * 1.28, -0.42, Math.sin(angle) * 1.28);
      rotor.add(mesh);
    }
    const ring = new three.Mesh(new three.TorusGeometry(1.28, 0.05, 10, 72), steel);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.14;
    rotor.add(ring);

    const arrow = new three.Shape();
    arrow.moveTo(0, -0.22);
    arrow.lineTo(0.9, -0.22);
    arrow.lineTo(0.9, -0.44);
    arrow.lineTo(1.45, 0);
    arrow.lineTo(0.9, 0.44);
    arrow.lineTo(0.9, 0.22);
    arrow.lineTo(0, 0.22);
    const arrowGeometry = new three.ExtrudeGeometry(arrow, { depth: 0.2, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 });
    arrowGeometry.rotateX(-Math.PI / 2);
    for (let i = 0; i < 4; i += 1) {
      const pivot = new three.Group();
      pivot.rotation.y = (i * Math.PI) / 2 + Math.PI / 4;
      const mesh = new three.Mesh(arrowGeometry, i % 2 ? hot : dark);
      mesh.position.set(1.9, -0.95, 0);
      pivot.add(mesh);
      rig.add(pivot);
    }

    const tokens: import("three").Mesh[] = [];
    const cube = new three.BoxGeometry(0.32, 0.32, 0.32);
    [dark, hot, white, dark].forEach((material) => {
      const mesh = new three.Mesh(cube, material);
      rig.add(mesh);
      tokens.push(mesh);
    });

    return {
      scene,
      camera,
      update(time, spin, tilt) {
        const distance = Math.max(10, 11 / camera.aspect);
        camera.position.set(0, distance * 0.48, distance * 0.88);
        camera.lookAt(0, -0.1, 0);
        rig.rotation.y = spin * 1.4 + Math.sin(time * 0.25) * 0.25;
        rig.rotation.x = tilt * 0.4;
        rotor.rotation.y = time * 0.5;
        tokens.forEach((mesh, i) => {
          const angle = time * 0.3 + (i * Math.PI) / 2;
          mesh.position.set(Math.cos(angle) * 2.35, 0.55 + Math.sin(time * 1.2 + i) * 0.18, Math.sin(angle) * 2.35);
          mesh.rotation.set(time * 0.6 + i, time * 0.4, 0);
        });
      },
    };
  };
}

export function CoreStage({ brand, accent }: { brand: string; accent: string }) {
  const { host, status } = useStage(setupFor(brand, accent), `core-${brand}-${accent}`);
  return (
    <div className="relative h-full w-full">
      <div ref={host} className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" role="img" aria-label="Rotating model of a design system core. Drag to rotate." />
      {status === "failed" && (
        <svg viewBox="0 0 200 160" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <ellipse cx="100" cy="118" rx="80" ry="26" fill={brand} />
          <rect x="72" y="58" width="56" height="60" fill="#e8eae6" />
          <ellipse cx="100" cy="58" rx="28" ry="10" fill={accent} />
        </svg>
      )}
    </div>
  );
}
