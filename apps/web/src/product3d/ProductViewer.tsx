import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../motion/useReducedMotion';
import { createProductModel, getProductModelLabel, type ProductModel } from './productModels';
import styles from './ProductViewer.module.css';

export interface ProductViewerProps {
  model: ProductModel;
  autoRotate?: boolean;
  className?: string;
}

interface SceneState {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  product: THREE.Group;
}

export function ProductViewer({ model, autoRotate = false, className = '' }: ProductViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<SceneState | null>(null);
  const dragRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();
  const label = getProductModelLabel(model);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || (typeof WebGLRenderingContext === 'undefined' && typeof WebGL2RenderingContext === 'undefined')) {
      setWebglAvailable(false);
      return undefined;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      setWebglAvailable(false);
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 5.2);
    const product = createProductModel(model);
    product.rotation.set(-0.08, -0.35, 0);
    scene.add(product);
    scene.add(new THREE.HemisphereLight(0xe9e3d6, 0x282522, 2.1));
    const keyLight = new THREE.DirectionalLight(0xffedcf, 3.2);
    keyLight.position.set(-3, 4, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x9ca9b7, 1.8);
    rimLight.position.set(3, 1, -3);
    scene.add(rimLight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    sceneRef.current = { renderer, scene, camera, product };
    setWebglAvailable(true);

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const width = Math.max(bounds.width, 1);
      const height = Math.max(bounds.height, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };
    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    if (autoRotate && !reducedMotion) {
      const animate = () => {
        product.rotation.y += 0.003;
        renderer.render(scene, camera);
        frame = window.requestAnimationFrame(animate);
      };
      frame = window.requestAnimationFrame(animate);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (frame) window.cancelAnimationFrame(frame);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      sceneRef.current = null;
    };
  }, [model, autoRotate, reducedMotion]);

  const renderScene = useCallback(() => {
    const current = sceneRef.current;
    if (current) current.renderer.render(current.scene, current.camera);
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    dragRef.current = { x: event.clientX, y: event.clientY, active: true };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !sceneRef.current) return;
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    dragRef.current = { x: event.clientX, y: event.clientY, active: true };
    sceneRef.current.product.rotation.y += dx * 0.009;
    sceneRef.current.product.rotation.x = THREE.MathUtils.clamp(sceneRef.current.product.rotation.x + dy * 0.006, -0.7, 0.7);
    renderScene();
  };

  const stopDragging = () => { dragRef.current.active = false; };

  const resetView = () => {
    if (!sceneRef.current) return;
    sceneRef.current.product.rotation.set(-0.08, -0.35, 0);
    renderScene();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!sceneRef.current) return;
    const { product } = sceneRef.current;
    const step = 0.12;
    if (event.key === 'ArrowLeft') product.rotation.y -= step;
    else if (event.key === 'ArrowRight') product.rotation.y += step;
    else if (event.key === 'ArrowUp') product.rotation.x -= step;
    else if (event.key === 'ArrowDown') product.rotation.x += step;
    else return;
    event.preventDefault();
    renderScene();
  };

  return (
    <div className={[styles.viewer, className].filter(Boolean).join(' ')} data-testid="product-viewer">
      <div
        className={styles.stage}
        role="group"
        aria-label={`${label} 3D viewer. Drag to rotate or use the arrow keys.`}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onPointerLeave={stopDragging}
        onKeyDown={onKeyDown}
      >
        <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label={`${label} three-dimensional preview`} />
        {webglAvailable === false && (
          <div className={styles.fallback} role="img" aria-label={`${label} visual preview`}>
            <span className={styles.fallbackShape} data-model={model} />
            <span className={styles.fallbackLabel}>3D preview unavailable</span>
          </div>
        )}
        <span className={styles.hint}>DRAG TO EXPLORE</span>
      </div>
      <button className={styles.reset} type="button" onClick={resetView} disabled={webglAvailable !== true}>Reset view</button>
    </div>
  );
}
