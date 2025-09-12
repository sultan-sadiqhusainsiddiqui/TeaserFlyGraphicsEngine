import React, { useState, useEffect } from "react";
import Cropper from "react-easy-crop";
import { useQueryParams } from "../hooks/useQueryParams";

export const CroppedBackground: React.FC<{
  editable?: boolean;
  style?: React.CSSProperties;
  className?: string;
}> = ({ editable = false, style = {}, className }) => {
  const { iu, ix, iy, iz, ir } = useQueryParams();

  const [crop, setCrop] = useState({ x: ix || 0, y: iy || 0 });
  const [zoom, setZoom] = useState(iz || 1);
  const [rotation, setRotation] = useState(ir || 0);

  useEffect(() => {
    setCrop({ x: ix || 0, y: iy || 0 });
    setZoom(iz || 1);
    setRotation(ir || 0);
  }, [ix, iy, iz, ir]);

  return (
    <div
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
      }}
    >
      <Cropper
        image={iu || "/img/background.webp"}
        crop={crop}
        zoom={zoom}
        rotation={rotation}
        onCropChange={setCrop}
        onZoomChange={() => {
          setZoom;
        }}
        onRotationChange={() => {
          setRotation;
        }}
        showGrid={false}
        style={{
          containerStyle: {
            position: "absolute",
            inset: 0,
            ...style,
          },
          cropAreaStyle: { visibility: editable ? "visible" : "hidden" },
        }}
        objectFit="cover"
        restrictPosition={true}
      />
    </div>
  );
};
