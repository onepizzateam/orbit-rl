import { Canvas, Storyboard } from "tempo-sdk/canvas";
import RLHome from "../../../../src/App";
import LabelRLHome from "./LabelRLHome";
import LabelConfigure from "./LabelConfigure";
import LabelTraining from "./LabelTraining";
import LabelResults from "./LabelResults";
import LabelCompare from "./LabelCompare";
import LabelFirstRun from "./LabelFirstRun";
import LabelEnvironments from "./LabelEnvironments";
import LabelRecovery from "./LabelRecovery";
import LabelCheckpoints from "./LabelCheckpoints";
import LabelRuns from "./LabelRuns";
import LabelExperiments from "./LabelExperiments";
import LabelSettings from "./LabelSettings";

export default function OrbitRlHomeCanvas() {
  return (
    <Canvas name="Orbit RL Home" backgroundColor="#232323">
      <Storyboard id="RLHome" component={RLHome} name="01 · Overview" layout={{ x: 740, y: 0 }}
        vrt
      />
      <Storyboard id="Configure" component={RLHome} props={{ initialScreen: "configure" }} name="02 · Configure a run" layout={{ x: 740, y: 1060 }}
        vrt
      />
      <Storyboard id="Training" component={RLHome} props={{ initialScreen: "training" }} name="03 · Monitor training" layout={{ x: 740, y: 2120 }} />
      <Storyboard id="Results" component={RLHome} props={{ initialScreen: "results" }} name="04 · Review results" layout={{ x: 740, y: 3180 }}
        vrt
      />
      <Storyboard id="Compare" component={RLHome} props={{ initialScreen: "compare" }} name="05 · Compare seeds" layout={{ x: 740, y: 4240 }} />
      <Storyboard id="FirstRun" component={RLHome} props={{ initialScreen: "first-run" }} name="First-run empty state" layout={{ x: 3000, y: 0 }} />
      <Storyboard id="Environments" component={RLHome} props={{ initialScreen: "environments" }} name="Environment library" layout={{ x: 3000, y: 1060 }} />
      <Storyboard id="Recovery" component={RLHome} props={{ initialScreen: "recovery" }} name="Runtime recovery" layout={{ x: 3000, y: 2120 }} />
      <Storyboard id="Checkpoints" component={RLHome} props={{ initialScreen: "checkpoints" }} name="Checkpoint library" layout={{ x: 3000, y: 3180 }} />
      <Storyboard id="Runs" component={RLHome} props={{ initialScreen: "runs" }} name="Run history" layout={{ x: 3000, y: 4240 }} />
      <Storyboard id="Experiments" component={RLHome} props={{ initialScreen: "experiments" }} name="Experiment groups" layout={{ x: 3000, y: 5300 }} />
      <Storyboard id="Settings" component={RLHome} props={{ initialScreen: "settings" }} name="Workspace settings" layout={{ x: 3000, y: 6360 }} />
      <Storyboard
        id="LabelRLHome"
        component={LabelRLHome}
        layout={{ x: 4, y: 0 }}
      />
      <Storyboard
        id="LabelConfigure"
        component={LabelConfigure}
        layout={{ x: 4, y: 1060 }}
      />
      <Storyboard
        id="LabelTraining"
        component={LabelTraining}
        layout={{ x: 4, y: 2120 }}
      />
      <Storyboard
        id="LabelResults"
        component={LabelResults}
        layout={{ x: 4, y: 3180 }}
      />
      <Storyboard
        id="LabelCompare"
        component={LabelCompare}
        layout={{ x: 4, y: 4240 }}
      />
      <Storyboard
        id="LabelFirstRun"
        component={LabelFirstRun}
        layout={{ x: 2264, y: 0 }}
      />
      <Storyboard
        id="LabelEnvironments"
        component={LabelEnvironments}
        layout={{ x: 2264, y: 1060 }}
      />
      <Storyboard
        id="LabelRecovery"
        component={LabelRecovery}
        layout={{ x: 2264, y: 2120 }}
      />
      <Storyboard
        id="LabelCheckpoints"
        component={LabelCheckpoints}
        layout={{ x: 2264, y: 3180 }}
      />
      <Storyboard
        id="LabelRuns"
        component={LabelRuns}
        layout={{ x: 2264, y: 4240 }}
      />
      <Storyboard
        id="LabelExperiments"
        component={LabelExperiments}
        layout={{ x: 2264, y: 5300 }}
      />
      <Storyboard
        id="LabelSettings"
        component={LabelSettings}
        layout={{ x: 2264, y: 6360 }}
      />
    </Canvas>
  );
}
