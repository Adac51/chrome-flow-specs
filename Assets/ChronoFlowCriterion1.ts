import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {findObject, check, text} from "./ChronoFlowLeafHelpers"

@component
export class ChronoFlowCriterion1 extends Scenario {
  async run(): Promise<void> {
    const counter = findObject("CounterTop")
    const counterScale = counter.getTransform().getLocalScale()
    check(Math.abs(counterScale.x - 120) < 0.1 && Math.abs(counterScale.z - 60) < 0.1, "counter must be 120 x 60 cm")
    const ringTarget = findObject("PrepRingTarget").getTransform().getLocalScale()
    check(Math.abs(ringTarget.x - 25) < 0.1, "prep interaction guide must be 25 cm across")
    const ringVisualScale = findObject("DoughRingVisual").getTransform().getLocalScale()
    check(Math.abs(ringVisualScale.x - 25) < 0.1 && Math.abs(ringVisualScale.z - 25) < 0.1, "visible dough ring must be 25 cm across")
    const ring = findObject("DoughRingVisual").getTransform().getLocalPosition()
    const pot = findObject("PotBody").getTransform().getLocalPosition()
    check(Math.abs((pot.x - ring.x) - 60) < 0.1, "burner must sit 60 cm to the right of prep")
    const potTarget = findObject("PotTarget").getTransform().getLocalPosition()
    check(Math.abs(potTarget.y - (pot.y + 6.5)) < 0.1, "pot interaction target sits on top of the pot")
    check(text("StepLabelVisual") === "Step 2: Roll dough to 25 cm", "launch label text")
    const stepLabelTransform = findObject("StepLabelVisual").getTransform()
    check(Math.abs(stepLabelTransform.getLocalRotation().y) < 0.001, "step label is not mirrored")
    const stepLabelText = findObject("StepLabelVisual").getComponent("Text3D") as Text3D
    check(stepLabelText.size >= 120, "step label uses a readable text size")
    const rulerTransform = findObject("RulerMarks").getTransform()
    check(Math.abs(rulerTransform.getLocalRotation().y) < 0.001, "metric ruler text is not mirrored")
    const rulerText = findObject("RulerMarks").getComponent("Text3D") as Text3D
    check(rulerText.size >= 42, "metric ruler uses a readable text size")
    check(findObject("PrepGuides").enabled, "prep ring and ruler visible on launch")
    check(findObject("PotBody").enabled, "procedural pot visible on launch")
  }
}

