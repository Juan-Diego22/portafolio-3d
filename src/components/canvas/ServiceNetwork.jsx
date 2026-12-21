import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import { Vector3 } from "three";

const TECHNOLOGIES = [
  "React",
  "Django",
  "Flask",
  "MySQL",
  "PostgreSQL",
  "Astro",
  "GitHub Actions",
  "TypeScript",
  "Python",
  "JavaScript",
  "Cloudflare",
  "Node.js",
  "Git",
  "Vite",
];
const CENTERS = [
  { index: 0, label: "Frontend" },
  { index: 4, label: "API" },
  { index: 8, label: "Base de datos" },
  { index: 12, label: "Integraciones" },
];
const MOBILE_CENTERS = [
  { index: 0, label: "Frontend" },
  { index: 2, label: "API" },
  { index: 5, label: "Base de datos" },
  { index: 7, label: "Integraciones" },
];
const SPHERE_RADIUS = 1.55;
const projectedLabelPosition = new Vector3();

const calculateClampedPosition = (label, object, camera, size) => {
  const projected = object.getWorldPosition(projectedLabelPosition).project(camera);
  const horizontalMargin = Math.min(size.width / 2, label.length * 5.6 + 28);
  const verticalMargin = Math.min(42, size.height / 4);
  const x = (projected.x * 0.5 + 0.5) * size.width;
  const y = (-projected.y * 0.5 + 0.5) * size.height;

  return [
    Math.min(size.width - horizontalMargin, Math.max(horizontalMargin, x)),
    Math.min(size.height - verticalMargin, Math.max(verticalMargin, y)),
  ];
};

const createNodes = (count, centers) => {
  const centerLabels = new Map(centers.map(({ index, label }) => [index, label]));
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  return Array.from({ length: count }, (_, index) => {
    const y = 1 - (2 * (index + 0.5)) / count;
    const radius = Math.sqrt(1 - y * y);
    const angle = goldenAngle * index;

    return {
      index,
      position: new Vector3(
        Math.cos(angle) * radius * SPHERE_RADIUS,
        y * SPHERE_RADIUS,
        Math.sin(angle) * radius * SPHERE_RADIUS
      ),
      technology: TECHNOLOGIES[index],
      center: centerLabels.get(index) ?? null,
    };
  });
};

const createConnections = (nodes) => {
  const connections = new Map();

  nodes.forEach((node) => {
    const nearest = nodes
      .filter((other) => other.index !== node.index)
      .map((other) => ({
        node: other,
        distance: node.position.distanceToSquared(other.position),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);

    nearest.forEach(({ node: other }) => {
      const key = [node.index, other.index].sort((a, b) => a - b).join("-");
      const [startIndex, endIndex] = key.split("-").map(Number);
      connections.set(key, [nodes[startIndex], nodes[endIndex]]);
    });
  });

  return Array.from(connections.values());
};

const Pulse = ({ start, end, offset }) => {
  const pulse = useRef(null);
  const progress = useRef(offset);

  useFrame((_, delta) => {
    progress.current = (progress.current + delta * 0.16) % 1;
    pulse.current.position.lerpVectors(start, end, progress.current);
  });

  return (
    <mesh ref={pulse}>
      <sphereGeometry args={[0.035, 6, 6]} />
      <meshBasicMaterial color='#7dd3fc' />
    </mesh>
  );
};

const NetworkNode = ({ node, isCenter, active, onActivate }) => (
  <mesh
    position={node.position}
    onPointerOver={(event) => {
      event.stopPropagation();
      if (event.nativeEvent.pointerType !== "touch") onActivate(node.index);
    }}
    onPointerOut={(event) => {
      if (event.nativeEvent.pointerType !== "touch") onActivate(null);
    }}
    onClick={(event) => {
      event.stopPropagation();
      onActivate(node.index);
    }}
  >
    <sphereGeometry args={[active ? 0.105 : isCenter ? 0.09 : 0.055, 8, 8]} />
    <meshStandardMaterial
      color='#7dd3fc'
      emissive='#38bdf8'
      emissiveIntensity={active ? 2 : isCenter ? 1.25 : 0.45}
      roughness={0.3}
    />
    {isCenter && (
      <Html
        position={[0, 0.2, 0]}
        center
        distanceFactor={7}
        calculatePosition={(object, camera, size) =>
          calculateClampedPosition(node.center, object, camera, size)
        }
        className='pointer-events-none'
      >
        <span className='whitespace-nowrap rounded-full border border-accent/50 bg-primary/90 px-2 py-1 text-[9px] font-semibold text-accent shadow-lg'>
          {node.center}
        </span>
      </Html>
    )}
    {active && (
      <Html
        position={[0, -0.22, 0]}
        center
        distanceFactor={7}
        calculatePosition={(object, camera, size) =>
          calculateClampedPosition(node.technology, object, camera, size)
        }
        className='pointer-events-none'
      >
        <span className='whitespace-nowrap rounded-md border border-white/15 bg-primary px-2 py-1 text-[10px] text-white shadow-lg'>
          {node.technology}
        </span>
      </Html>
    )}
  </mesh>
);

const FitNetworkCamera = () => {
  const camera = useThree((state) => state.camera);
  const { width, height } = useThree((state) => state.size);

  useEffect(() => {
    const aspect = width / Math.max(height, 1);
    const fittingAspect = Math.min(1, aspect);
    const fov = (camera.fov * Math.PI) / 180;
    const distance =
      ((SPHERE_RADIUS + 0.12) * 1.08) /
      (Math.tan(fov / 2) * fittingAspect);

    camera.position.setLength(Math.max(5.2, distance));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, height, width]);

  return null;
};

const Network = ({ nodeCount, reducedMotion, activeNode, onActivate }) => {
  const group = useRef(null);
  const centers = nodeCount < 14 ? MOBILE_CENTERS : CENTERS;
  const nodes = useMemo(() => createNodes(nodeCount, centers), [nodeCount]);
  const connections = useMemo(() => createConnections(nodes), [nodes]);
  const centerIndexes = useMemo(
    () => new Set(centers.map(({ index }) => index)),
    [centers]
  );

  useFrame((_, delta) => {
    if (!reducedMotion && group.current) {
      group.current.rotation.y += delta * 0.055;
      group.current.rotation.x += delta * 0.018;
    }
  });

  return (
    <group ref={group}>
      {connections.map(([start, end]) => (
        <Line
          key={`${start.index}-${end.index}`}
          points={[start.position, end.position]}
          color='#9fb0ff'
          transparent
          opacity={0.22}
          lineWidth={0.7}
        />
      ))}
      {!reducedMotion &&
        connections.slice(0, 7).map(([start, end], index) => (
          <Pulse
            key={`pulse-${start.index}-${end.index}`}
            start={start.position}
            end={end.position}
            offset={index / 7}
          />
        ))}
      {nodes.map((node) => (
        <NetworkNode
          key={node.index}
          node={node}
          isCenter={centerIndexes.has(node.index)}
          active={activeNode === node.index}
          onActivate={onActivate}
        />
      ))}
    </group>
  );
};

const ServiceNetwork = ({ isVisible = true }) => {
  const [activeNode, setActiveNode] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [isSmallScreen, setIsSmallScreen] = useState(
    () => window.matchMedia("(max-width: 640px)").matches
  );
  const nodeCount = isSmallScreen ? 9 : 14;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => setReducedMotion(event.matches);

    if (preference.addEventListener) {
      preference.addEventListener("change", handleChange);
      return () => preference.removeEventListener("change", handleChange);
    }

    preference.addListener(handleChange);
    return () => preference.removeListener(handleChange);
  }, []);

  useEffect(() => {
    const breakpoint = window.matchMedia("(max-width: 640px)");
    const handleChange = (event) => setIsSmallScreen(event.matches);

    if (breakpoint.addEventListener) {
      breakpoint.addEventListener("change", handleChange);
      return () => breakpoint.removeEventListener("change", handleChange);
    }

    breakpoint.addListener(handleChange);
    return () => breakpoint.removeListener(handleChange);
  }, []);

  return (
    <Canvas
      aria-label='Red 3D interactiva de servicios y tecnologías'
      role='img'
      className='service-network-canvas'
      frameloop={isVisible && !reducedMotion ? "always" : "demand"}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <FitNetworkCamera />
      <ambientLight intensity={0.65} />
      <pointLight position={[3, 3, 4]} intensity={1.2} color='#9fb0ff' />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.65}
      />
      <Network
        nodeCount={nodeCount}
        reducedMotion={reducedMotion}
        activeNode={activeNode}
        onActivate={setActiveNode}
      />
    </Canvas>
  );
};

export default ServiceNetwork;
