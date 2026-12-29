import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Plate } from "../mocks/Plate";
import { PhoneFrame } from "../ui/Frames";
import { buildScreens } from "./screenTextures";
import { useStage, type StageSetup, type Three } from "./useStage";

function rounded(three: Three, w: number, h: number, r: number) {
  const s = new three.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function flat(three: Three, w: number, h: number, r: number) {
  const geometry = new three.ShapeGeometry(rounded(three, w, h, r), 10);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < position.count; i += 1) uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5);
  return geometry;
}

const setup: StageSetup = async (three, renderer) => {
  const screens = await buildScreens();
  const scene = new three.Scene();
  const camera = new three.PerspectiveCamera(30, 1, 0.1, 60);
  const pmrem = new three.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  pmrem.dispose();
  const key = new three.DirectionalLight(0xffffff, 1.4);
  key.position.set(3, 4, 6);
  scene.add(key);

  const texture = (canvas: HTMLCanvasElement) => {
    const t = new three.CanvasTexture(canvas);
    t.colorSpace = three.SRGBColorSpace;
    t.anisotropy = 4;
    return new three.MeshBasicMaterial({ map: t, toneMapped: false, transparent: true });
  };

  const metal = new three.MeshStandardMaterial({ color: 0x8d949c, metalness: 0.95, roughness: 0.28 });
  const glass = new three.MeshStandardMaterial({ color: 0x08090a, metalness: 0.4, roughness: 0.2 });
  const bodyGeometry = new three.ExtrudeGeometry(rounded(three, 1.96, 4.06, 0.32), { depth: 0.16, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 3, curveSegments: 12 });
  bodyGeometry.translate(0, 0, -0.08);

  const phone = (canvas: HTMLCanvasElement) => {
    const group = new three.Group();
    group.add(new three.Mesh(bodyGeometry, metal));
    const bezel = new three.Mesh(flat(three, 1.93, 4.03, 0.3), glass);
    bezel.position.z = 0.122;
    const screen = new three.Mesh(flat(three, 1.84, 3.9, 0.25), texture(canvas));
    screen.position.z = 0.124;
    const island = new three.Mesh(flat(three, 0.52, 0.14, 0.07), glass);
    island.position.set(0, 1.82, 0.127);
    group.add(bezel, screen, island);
    scene.add(group);
    return group;
  };

  const left = phone(screens.trip);
  const right = phone(screens.money);
  const front = phone(screens.sport);
  const card = new three.Mesh(flat(three, 2.3, 0.71, 0.14), texture(screens.card));
  scene.add(card);

  return {
    scene,
    camera,
    update(time, spin, tilt) {
      const wide = camera.aspect;
      camera.position.set(0, 0, Math.max(10.4, 9.4 / wide) + 1.2);
      const spread = Math.min(1, Math.max(0.68, wide));
      front.position.set(0, -0.1 + Math.sin(time * 0.9) * 0.08, 0.9);
      front.rotation.set(tilt * 0.6, -0.16 + spin, -0.04);
      left.position.set(-1.8 * spread, 0.25 + Math.sin(time * 0.8 + 2) * 0.1, -0.7);
      left.rotation.set(tilt * 0.4, 0.34 + spin * 0.6, 0.11);
      right.position.set(1.8 * spread, -0.25 + Math.sin(time * 0.75 + 4) * 0.1, -0.7);
      right.rotation.set(tilt * 0.4, -0.44 + spin * 0.6, -0.13);
      card.position.set(-0.95 * spread, -1.45 + Math.sin(time * 1.1 + 1) * 0.12, 1.6);
      card.rotation.set(0, spin * 0.3, 0.05);
    },
  };
};

export function PhoneStage() {
  const { host, status } = useStage(setup, "phones");
  return (
    <div className="relative h-full w-full">
      <div ref={host} className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" role="img" aria-label="Three floating phones showing sport, travel and finance app designs. Drag to rotate." />
      {status !== "ready" && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center py-4">
          <div className="h-full" style={{ aspectRatio: "9 / 19", maxWidth: "70%" }}>
            <PhoneFrame className="w-full">
              <Plate source="screen:sport-feed" alt="Sports app" />
            </PhoneFrame>
          </div>
        </div>
      )}
    </div>
  );
}
