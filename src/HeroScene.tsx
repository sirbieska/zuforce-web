import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// Heavy WebGL dependencies live in a separate lazy-loaded chunk.
function CloudMark(){
 const group=useRef<THREE.Group>(null);
 const texture=useMemo(()=>{const t=new THREE.TextureLoader().load('/mark.svg');t.colorSpace=THREE.SRGBColorSpace;return t},[]);
 useEffect(()=>()=>texture.dispose(),[texture]);
 useFrame((state,delta)=>{if(group.current){group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,state.pointer.x*.24,2.2,delta);group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,-state.pointer.y*.12,2.2,delta)}});
 return <group ref={group}><mesh><planeGeometry args={[3.8,2.97]}/><meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} depthWrite={false}/></mesh></group>;
}
function Starfield(){const points=useRef<THREE.Points>(null);const positions=useMemo(()=>{const arr=new Float32Array(1000*3);for(let i=0;i<1000;i++){const a=i*2.39996;const r=Math.sqrt(i/1000)*6.8;arr[i*3]=Math.cos(a)*r;arr[i*3+1]=Math.sin(a)*r*.76;arr[i*3+2]=Math.sin(i*1.37)*2-2;}return arr},[]);useFrame((_,delta)=>{if(points.current)points.current.rotation.z+=delta*.012});return <points ref={points}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial size={.022} color="#58c8ff" transparent opacity={.7} depthWrite={false} sizeAttenuation/></points>}
function Scene(){return <><PerspectiveCamera makeDefault position={[0,0,5.7]} fov={42}/><ambientLight intensity={1.1}/><directionalLight position={[-3,5,6]} intensity={3} color="#83eaff"/><pointLight position={[3,-2,3]} intensity={50} color="#007aff"/><Starfield/><Float speed={1.15} rotationIntensity={.12} floatIntensity={.32}><CloudMark/></Float></>}

export default function HeroScene(){
 return <Canvas dpr={[1,1.6]} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}}
   fallback={<img src="/mark.svg" alt="" className="experience-fallback" width={640} height={500}/>}>
   <Scene/>
 </Canvas>;
}
