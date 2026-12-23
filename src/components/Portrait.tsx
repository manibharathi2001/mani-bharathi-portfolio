import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState, type RefObject } from "react";
import { MathUtils, NoToneMapping, Group, Mesh, Color, DirectionalLight } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

type Props = {
  pose: RefObject<{yaw:number;pitch:number;tilt:number;accent:string;nod:number;turn:number}>;
  active: boolean;
  onReady: (value: boolean) => void;
  onFailure: (value: boolean) => void;
};

// Close the eyes along a curved lid line, keeping the corners in place.
function rig(scene: Group) {
  const pivot = new Group();
  pivot.name = "Neck";
  pivot.position.set(0,-.96,-.12);
  scene.add(pivot);
  for (const part of ["Head","Face","Eyes"]) pivot.attach(scene.getObjectByName(part)!);
  scene.getObjectByName("Eyes")!.traverse(part => {
    if (!(part instanceof Mesh)) return;
    const geometry = part.geometry;
    const closed = geometry.attributes.position.clone();
    for(let i=0;i<closed.count;i++) {
      const u = (Math.abs(closed.getX(i))-.45)/.265;
      closed.setY(i,-.059+.06*u*u);
    }
    geometry.morphAttributes.position = [closed];
    part.updateMorphTargets();
  });
  return scene;
}

function Bust({ active, onReady, onFailure, scene, pose }: Props & {scene: Group}) {
  const eyes = scene.getObjectByName("Eyes");
  const head = scene.getObjectByName("Neck")!;
  const rim = useRef<DirectionalLight>(null);
  const color = useRef(new Color());
  const target = useRef({x: 0, y: 0});
  const elapsed = useRef(0);
  const { gl, invalidate } = useThree();

  useEffect(() => {
    const lost = () => onFailure(true);
    gl.domElement.addEventListener("webglcontextlost", lost);
    const id = requestAnimationFrame(() => onReady(true));
    return () => {
      cancelAnimationFrame(id);
      gl.domElement.removeEventListener("webglcontextlost", lost);
    };
  }, [gl, onReady, onFailure]);

  useEffect(() => {
    if (!active) return;
    const move = (event: PointerEvent) => {
      const box = gl.domElement.getBoundingClientRect();
      target.current = {
        x: MathUtils.clamp((event.clientX-box.left)/box.width-.5, -1, 1),
        y: MathUtils.clamp((event.clientY-box.top)/box.height-.5, -1, 1),
      };
    };
    const reset = () => { target.current = {x: 0, y: 0}; };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", reset);
    // Follow the display refresh rate on desktop and cap touch devices at 30 fps.
    const interval = matchMedia("(pointer: coarse)").matches ? 1000/30 : 1000/60;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last >= interval - 1) {
        last = now;
        invalidate();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
    };
  }, [active, gl, invalidate]);

  useFrame((_, delta) => {
    if (!active) return;
    const dt = Math.min(delta, .06);
    const t = elapsed.current += dt;
    const cue = pose.current;
    const yaw = cue.yaw + target.current.x*.115;
    scene.rotation.y = MathUtils.damp(scene.rotation.y, yaw*.33+cue.turn, 8, dt);
    head.rotation.y = MathUtils.damp(head.rotation.y, yaw*.67, 7, dt);
    head.rotation.x = MathUtils.damp(head.rotation.x, cue.pitch+target.current.y*.055+cue.nod, 9, dt);
    head.rotation.z = MathUtils.damp(head.rotation.z, cue.tilt, 5, dt);
    cue.nod *= Math.exp(-dt*6);
    scene.position.y = .012 * Math.sin(t*1.6);
    rim.current?.color.lerp(color.current.set(cue.accent),1-Math.exp(-dt*5));
    const blink = .92 * Math.exp(-Math.pow(((t % 5.4)-4.1)/.077,2));
    eyes?.traverse(part => {
      if(part instanceof Mesh && part.morphTargetInfluences) part.morphTargetInfluences[0]=blink;
    });
  });
  return <><primitive object={scene}/><directionalLight ref={rim} position={[3,2,-3]} intensity={3.6}/></>;
}

export default function Portrait(props: Props) {
  const [scene, setScene] = useState<Group>();
  const { onFailure } = props;
  useEffect(() => {
    let cancelled = false;
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    loader.loadAsync("/models/mani.glb").then(model => {
      if (!cancelled) setScene(rig(model.scene));
    }).catch(() => {
      if (!cancelled) onFailure(true);
    });
    return () => { cancelled = true; };
  }, [onFailure]);

  if (!scene) return null;
  return <Canvas frameloop="demand" dpr={[1, 1.5]} gl={{alpha:true, antialias:true, toneMapping:NoToneMapping}}
    camera={{position:[0,.18,14.16], fov:22.62, near:1, far:30}}
    onCreated={({camera}) => camera.lookAt(0,-.8,0)}>
    <hemisphereLight intensity={1.1} groundColor="#b19999"/>
    <directionalLight position={[-3,4.5,5]} color="#ffebdb" intensity={2.8}/>
    <directionalLight position={[3,1,4]} color="#ccddff" intensity={1.3}/>
    <directionalLight position={[-3,3,-3]} color="#b3caff" intensity={2}/>
    <Bust {...props} scene={scene}/>
  </Canvas>;
}
