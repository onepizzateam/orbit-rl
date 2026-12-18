import { Canvas, Storyboard } from "tempo-sdk/canvas";
import RLHome from "../../../../src/App";
import { HtmlStoryboard as TempoCanvasHtmlStoryboard } from "tempo-sdk/canvas";

export default function OrbitRlHomeCanvas() {
  return (
    <Canvas name="Orbit RL Home" backgroundColor="#232323">
      <Storyboard id="RLHome" component={RLHome} name="RL Studio · Idle Home" layout={{ x: 0, y: 0 }}
      />
      <TempoCanvasHtmlStoryboard
        id="DivExtractStoryboard"
        name="DivExtractStoryboard"
        filepath="./DivExtractStoryboard.html"
        layout={{ x: 1520, y: 0, width: 1440, height: 960 }}
      />
    </Canvas>
  );
}
