import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {findObject, check, controller, text, interactable} from "./ChronoFlowLeafHelpers"
import {LeafHandInteractor} from "Leaf.lspkg/Interactors/interactor/LeafTwoHandInteractor"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"

@component
export class ChronoFlowCriterion2 extends Scenario {
  async run(): Promise<void> {
    await LeafHandInteractor.get("right").trigger(interactable("PrepRingTarget"))
    await sleep(100)
    check(text("StepLabelVisual") === "Step 3: Spread sauce", "pinch advances recipe text")
    check(!findObject("PrepGuides").enabled, "dough guides hide after advancing")
    const labelPosition = findObject("StepLabelVisual").getTransform().getWorldPosition()
    check(labelPosition.x > 0, "stove step label moves to pot zone")
  }
}

