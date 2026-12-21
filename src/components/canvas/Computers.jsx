import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import { Euler, Vector3 } from "three";

import CanvasLoader from "../Loader";

const COMPUTER_TRANSFORMS = {
  desktop: { scale: 0.75, position: [0, -3.25, -1.5] },
  mobile: { scale: 0.7, position: [0, -3, -2.2] },
};
const COMPUTER_ROTATION = [-0.01, -0.2, -0.1];
const SCREEN_LOCAL_CENTER = new Vector3(-1.362, 3.001, 3.004);
const COMPUTER_EULER = new Euler(...COMPUTER_ROTATION);
const CAMERA_TRANSITION_DURATION = {
  zooming: 1,
  entering: 0.72,
  returning: 0.95,
};
const CLICK_DRAG_THRESHOLD = 6;
const MOBILE_MEDIA_QUERY = "(max-width: 500px)";
const REDUCED_MOTION_MEDIA_QUERY = "(prefers-reduced-motion: reduce)";

const readMediaQuery = (query) =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia(query).matches;

const subscribeToMediaQuery = (query, onChange) => {
  if (typeof window.matchMedia !== "function") return () => {};

  const mediaQuery = window.matchMedia(query);
  const handleChange = (event) => onChange(event.matches);

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }

  mediaQuery.addListener(handleChange);
  return () => mediaQuery.removeListener(handleChange);
};

const Computers = ({
  isMobile,
  onActivate,
  onHoverChange,
}) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");
  const transform = isMobile
    ? COMPUTER_TRANSFORMS.mobile
    : COMPUTER_TRANSFORMS.desktop;

  return (
    <mesh>
      <hemisphereLight intensity={0.15} groundColor='black' />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />
      <primitive
        object={computer.scene}
        scale={transform.scale}
        position={transform.position}
        rotation={COMPUTER_ROTATION}
        onClick={(event) => {
          if (event.delta <= CLICK_DRAG_THRESHOLD) {
            onActivate();
          }
        }}
        onPointerEnter={(event) => {
          if (event.nativeEvent.pointerType !== "touch") {
            onHoverChange(true);
          }
        }}
        onPointerLeave={(event) => {
          if (event.nativeEvent.pointerType !== "touch") {
            onHoverChange(false);
          }
        }}
      />
    </mesh>
  );
};

const CameraJourney = ({
  cameraPhase,
  controlsRef,
  screenTarget,
  onZoomComplete,
  onEnterComplete,
  onReturnComplete,
}) => {
  const camera = useThree((state) => state.camera);
  const initialPosition = useRef(camera.position.clone());
  const initialTarget = useRef(new Vector3(0, 0, 0));
  const animation = useRef(null);

  useFrame((_, delta) => {
    if (cameraPhase === "idle") {
      animation.current = null;
      return;
    }

    const controls = controlsRef.current;
    if (!controls) return;

    if (!animation.current || animation.current.phase !== cameraPhase) {
      const startPosition = camera.position.clone();
      const startTarget = controls.target.clone();
      let endPosition;
      let endTarget;

      if (cameraPhase === "zooming") {
        endTarget = screenTarget.clone();
        const direction = startPosition.clone().sub(endTarget);
        direction.y = 0;
        direction.normalize();
        endPosition = endTarget.clone().addScaledVector(direction, 3.8);
      } else if (cameraPhase === "entering") {
        endTarget = screenTarget.clone();
        const direction = startPosition.clone().sub(endTarget);
        direction.y = 0;
        direction.normalize();
        endPosition = endTarget.clone().addScaledVector(direction, 0.65);
      } else {
        endPosition = initialPosition.current.clone();
        endTarget = initialTarget.current.clone();
      }

      animation.current = {
        phase: cameraPhase,
        elapsed: 0,
        startPosition,
        startTarget,
        endPosition,
        endTarget,
        duration: CAMERA_TRANSITION_DURATION[cameraPhase],
        complete: false,
      };
    }

    const transition = animation.current;
    if (transition.complete) return;

    transition.elapsed = Math.min(
      transition.elapsed + delta,
      transition.duration
    );
    const progress = transition.elapsed / transition.duration;
    const easedProgress = progress * progress * (3 - 2 * progress);

    camera.position.lerpVectors(
      transition.startPosition,
      transition.endPosition,
      easedProgress
    );
    controls.target.lerpVectors(
      transition.startTarget,
      transition.endTarget,
      easedProgress
    );
    camera.lookAt(controls.target);

    if (progress === 1) {
      transition.complete = true;
      if (transition.phase === "zooming") {
        onZoomComplete();
      } else if (transition.phase === "entering") {
        onEnterComplete();
      } else {
        onReturnComplete();
      }
    }
  });

  return null;
};

const waitForScrollToSettle = () =>
  new Promise((resolve) => {
    let idleTimer;
    let safetyTimer;

    const finish = () => {
      window.clearTimeout(idleTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", handleScroll);
      resolve();
    };

    const handleScroll = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(finish, 140);
    };

    safetyTimer = window.setTimeout(finish, 3500);
    window.addEventListener("scroll", handleScroll, { passive: true });
    idleTimer = window.setTimeout(finish, 140);
  });

const ComputersCanvas = ({ onRegisterProjectJourney }) => {
  const [isMobile, setIsMobile] = useState(() =>
    readMediaQuery(MOBILE_MEDIA_QUERY)
  );
  const [isHovered, setIsHovered] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [cameraPhase, setCameraPhase] = useState("idle");
  const [portalStage, setPortalStage] = useState("idle");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => readMediaQuery(REDUCED_MOTION_MEDIA_QUERY)
  );
  const controlsRef = useRef(null);
  const navigationInProgress = useRef(false);
  const cameraEntryComplete = useRef(false);
  const portalEntryComplete = useRef(false);
  const scrollStarted = useRef(false);
  const journeyTimeout = useRef(null);
  const reducedMotionTimeout = useRef(null);
  const screenTarget = useMemo(() => {
    const transform = isMobile
      ? COMPUTER_TRANSFORMS.mobile
      : COMPUTER_TRANSFORMS.desktop;

    return SCREEN_LOCAL_CENTER.clone()
      .multiplyScalar(transform.scale)
      .applyEuler(COMPUTER_EULER)
      .add(new Vector3(...transform.position));
  }, [isMobile]);

  useEffect(() => {
    return subscribeToMediaQuery(MOBILE_MEDIA_QUERY, setIsMobile);
  }, []);

  useEffect(() => {
    return subscribeToMediaQuery(
      REDUCED_MOTION_MEDIA_QUERY,
      setPrefersReducedMotion
    );
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(journeyTimeout.current);
      window.clearTimeout(reducedMotionTimeout.current);
    },
    []
  );

  const finishReducedMotionNavigation = useCallback((projects) => {
    window.clearTimeout(journeyTimeout.current);
    window.clearTimeout(reducedMotionTimeout.current);
    setCameraPhase("idle");
    setPortalStage("reduced");
    projects.scrollIntoView({ behavior: "auto", block: "start" });
    reducedMotionTimeout.current = window.setTimeout(() => {
      setPortalStage("idle");
      navigationInProgress.current = false;
    }, 700);
  }, []);

  const skipToProjects = useCallback((projects) => {
    window.clearTimeout(journeyTimeout.current);
    setCameraPhase("idle");
    setPortalStage("idle");
    projects.scrollIntoView({ behavior: "auto", block: "start" });
    navigationInProgress.current = false;
  }, []);

  useEffect(() => {
    if (!prefersReducedMotion || !navigationInProgress.current) return;

    const projects = document.getElementById("projects");
    if (!projects) {
      console.error("No se encontró la sección Proyectos.");
      navigationInProgress.current = false;
      return;
    }

    finishReducedMotionNavigation(projects);
  }, [finishReducedMotionNavigation, prefersReducedMotion]);

  const startCameraJourney = useCallback(() => {
    setPortalStage("idle");
    setCameraPhase("zooming");
    journeyTimeout.current = window.setTimeout(() => {
      const projects = document.getElementById("projects");
      if (!projects) {
        console.error("No se encontró la sección Proyectos.");
        navigationInProgress.current = false;
        return;
      }

      skipToProjects(projects);
    }, 5000);
  }, [skipToProjects]);

  const navigateToProjects = useCallback(() => {
    if (navigationInProgress.current) return;

    setShowHint(false);
    navigationInProgress.current = true;

    const projects = document.getElementById("projects");
    if (!projects) {
      console.error("No se encontró la sección Proyectos.");
      navigationInProgress.current = false;
      return;
    }

    if (prefersReducedMotion) {
      finishReducedMotionNavigation(projects);
      return;
    }

    cameraEntryComplete.current = false;
    portalEntryComplete.current = false;
    scrollStarted.current = false;
    startCameraJourney();
  }, [
    finishReducedMotionNavigation,
    prefersReducedMotion,
    startCameraJourney,
  ]);

  useEffect(() => {
    onRegisterProjectJourney(navigateToProjects);
    return () => {
      onRegisterProjectJourney(null);
    };
  }, [navigateToProjects, onRegisterProjectJourney]);

  const handleZoomComplete = useCallback(() => {
    setPortalStage("entering");
    setCameraPhase("entering");
  }, []);

  const startProjectsTransition = useCallback(async () => {
    if (
      !cameraEntryComplete.current ||
      !portalEntryComplete.current ||
      scrollStarted.current
    ) {
      return;
    }

    scrollStarted.current = true;
    window.clearTimeout(journeyTimeout.current);
    setPortalStage("sealed");
    const projects = document.getElementById("projects");
    if (!projects) {
      console.error("No se encontró la sección Proyectos.");
      setPortalStage("revealing");
      setCameraPhase("returning");
      return;
    }

    projects.scrollIntoView({ behavior: "smooth", block: "start" });
    await waitForScrollToSettle();
    setPortalStage("revealing");
    setCameraPhase("returning");
  }, []);

  const handleEnterComplete = useCallback(() => {
    cameraEntryComplete.current = true;
    void startProjectsTransition();
  }, [startProjectsTransition]);

  const handleReturnComplete = useCallback(() => {
    setCameraPhase("idle");
    navigationInProgress.current = false;
  }, []);

  const handlePortalAnimationEnd = (event) => {
    if (event.target !== event.currentTarget) return;

    if (portalStage === "entering") {
      portalEntryComplete.current = true;
      void startProjectsTransition();
    } else if (portalStage === "revealing") {
      setPortalStage("idle");
    }
  };

  return (
    <>
      <Canvas
        className={`computer-canvas ${
          isHovered ? "computer-canvas-hovered" : ""
        }`}
        frameloop={cameraPhase === "idle" ? "demand" : "always"}
        shadows
        dpr={[1, 2]}
        camera={{ position: [20, 3, 5], fov: 25 }}
        gl={{ preserveDrawingBuffer: true }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            ref={controlsRef}
            makeDefault
            enabled={cameraPhase === "idle"}
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <Computers
            isMobile={isMobile}
            onActivate={navigateToProjects}
            onHoverChange={setIsHovered}
          />
        </Suspense>

        <CameraJourney
          cameraPhase={cameraPhase}
          controlsRef={controlsRef}
          screenTarget={screenTarget}
          onZoomComplete={handleZoomComplete}
          onEnterComplete={handleEnterComplete}
          onReturnComplete={handleReturnComplete}
        />
        <Preload all />
      </Canvas>

      {showHint && (
        <button
          type='button'
          aria-label={
            prefersReducedMotion
              ? "Ir a Proyectos sin animación de cámara"
              : "Acercar al computador y desplazarse a Proyectos"
          }
          onClick={navigateToProjects}
          className='absolute right-6 bottom-[28%] z-10 rounded-full border border-accent/70 bg-primary/90 px-3 py-2 text-xs font-medium text-accent shadow-lg transition-colors hover:bg-tertiary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:right-[12%] sm:bottom-[22%]'
        >
          {prefersReducedMotion ? "Ver proyectos" : "Toca el computador"}
        </button>
      )}

      {portalStage !== "idle" && (
        <div
          className={`computer-portal computer-portal--${portalStage}`}
          aria-hidden='true'
          onAnimationEnd={handlePortalAnimationEnd}
        >
          <div className='computer-portal__scanlines' />
          <div className='computer-portal__rings' />
          <div className='computer-portal__content'>
            <span className='computer-portal__status'>
              {portalStage === "reduced"
                ? "MOVIMIENTO REDUCIDO"
                : "PORTAFOLIO · ACCESO INMERSIVO"}
            </span>
            <h2>Entrando a mis proyectos</h2>
            <p>
              {portalStage === "reduced"
                ? "La preferencia de tu dispositivo desactiva el acercamiento de cámara. Abriendo Proyectos directamente."
                : "Atravesando la pantalla..."}
            </p>
            <div className='computer-portal__progress'>
              <span />
            </div>
            <span className='computer-portal__stack'>
              REACT <i /> PYTHON <i /> 
            </span>
          </div>
        </div>
      )}
    </>
  );
};

export default ComputersCanvas;
