import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import ModelObject from "./ModelObject";
import { loadModelData, saveModelData } from "../utils/firestoreUtils";

export default function Scene() {
  const [viewMode, setViewMode] = useState("3D");
  const [model1Data, setModel1Data] = useState(null);
  const [model2Data, setModel2Data] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const m1 = await loadModelData("model1");
      const m2 = await loadModelData("model2");
      setModel1Data(m1);
      setModel2Data(m2);
    };
    loadData();
  }, []);

  if (!model1Data || !model2Data) return <p>Loading models...</p>;

  const cameraPosition = viewMode === "3D" ? [8, 8, 8] : [0, 15, 0];


  const handleRotate = async (modelId, axis, delta) => {
    const modelData = modelId === "model1" ? model1Data : model2Data;
    const newRotation = {
      ...modelData.rotation,
      [axis]: modelData.rotation[axis] + delta,
    };
    await saveModelData(modelId, {
      position: modelData.position,
      rotation: newRotation,
    });
    if (modelId === "model1") setModel1Data({ ...model1Data, rotation: newRotation });
    else setModel2Data({ ...model2Data, rotation: newRotation });
  };

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      {/* Toggle */}
      <button
        style={{ position: "absolute", top: 20, left: 20, zIndex: 10 }}
        onClick={() => setViewMode(viewMode === "3D" ? "2D" : "3D")}
      >
        Toggle View ({viewMode})
      </button>

      {/* Kontrole */}
      <div style={{ position: "absolute", top: 20, right: 20, zIndex: 10 }}>
        <h4>Rotiraj prvi model</h4>
        <button onClick={() => handleRotate("model1", "x", 0.1)}>↻ X+</button>
        <button onClick={() => handleRotate("model1", "x", -0.1)}>↺ X-</button>
        <button onClick={() => handleRotate("model1", "y", 0.1)}>↻ Y+</button>
        <button onClick={() => handleRotate("model1", "y", -0.1)}>↺ Y-</button>
        <button onClick={() => handleRotate("model1", "z", 0.1)}>↻ Z+</button>
        <button onClick={() => handleRotate("model1", "z", -0.1)}>↺ Z-</button>

        <h4>Rotiraj drugi model</h4>
        <button onClick={() => handleRotate("model2", "x", 0.1)}>↻ X+</button>
        <button onClick={() => handleRotate("model2", "x", -0.1)}>↺ X-</button>
        <button onClick={() => handleRotate("model2", "y", 0.1)}>↻ Y+</button>
        <button onClick={() => handleRotate("model2", "y", -0.1)}>↺ Y-</button>
        <button onClick={() => handleRotate("model2", "z", 0.1)}>↻ Z+</button>
        <button onClick={() => handleRotate("model2", "z", -0.1)}>↺ Z-</button>
      </div>

      <Canvas camera={{ position: cameraPosition, fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <gridHelper args={[20, 20]} />

        <OrbitControls
          enableRotate={viewMode === "3D"}
          enablePan={false}
          enableZoom={true}
        />

       <ModelObject
  modelPath="/models/model1.glb"
  modelId="model1"
  position={model1Data.position}
  setPosition={(pos) =>
    setModel1Data({ ...model1Data, position: pos })
  }
  rotation={model1Data.rotation}
  setRotation={(rot) =>
    setModel1Data({ ...model1Data, rotation: rot })
  }
/>

<ModelObject
  modelPath="/models/model2.glb"
  modelId="model2"
  position={model2Data.position}
  setPosition={(pos) =>
    setModel2Data({ ...model2Data, position: pos })
  }
  rotation={model2Data.rotation}
  setRotation={(rot) =>
    setModel2Data({ ...model2Data, rotation: rot })
  }
/>

      </Canvas>
    </div>
  );
}
