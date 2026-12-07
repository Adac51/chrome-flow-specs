import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {findObject, check, controller, text, interactable} from "./ChronoFlowLeafHelpers"
import {LeafHandInteractor} from "Leaf.lspkg/Interactors/interactor/LeafTwoHandInteractor"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"

@component
export class ChronoFlowCriterion5 extends Scenario {
  async run(): Promise<void> {
    const hand = LeafHandInteractor.get("right")
    await hand.trigger(interactable("CounterTarget"))
    check(controller().isTimerRunning, "new timer is running")
    await hand.trigger(interactable("TimerTarget"))
    check(controller().isTimerPaused, "pinching a running timer pauses it")
    await hand.trigger(interactable("CounterTarget"))
    await sleep(15200)
    check(controller().isTimerFinished, "second timer reaches zero")
    await hand.trigger(interactable("TimerTarget"))
    check(!controller().isTimerVisible, "pinching a finished timer dismisses it")
    await hand.trigger(interactable("StepLabelVisual"))
    await hand.trigger(interactable("StepLabelVisual"))
    check(text("StepLabelVisual") === "Done — Enjoy!", "final recipe step shows the done badge text")
    check(findObject("DoneBadge").enabled, "done badge is visible briefly")
    await sleep(2700)
    check(controller().isWorkspaceCleared, "workspace clears after the done badge")
  }
}

