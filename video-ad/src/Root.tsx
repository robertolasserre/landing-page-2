import React from "react";
import { Composition } from "remotion";
import { LegalAdVideo } from "./LegalAdVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LegalAd"
      component={LegalAdVideo}
      durationInFrames={660}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
