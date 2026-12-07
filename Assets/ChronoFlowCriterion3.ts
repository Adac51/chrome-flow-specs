import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {findObject, check, controller, text, interactable} from "./ChronoFlowLeafHelpers"
import {LeafHandInteractor} from "Leaf.lspkg/Interactors/interactor/LeafTwoHandInteractor"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"

@component
export class ChronoFlowCriterion3 extends Scenario {
  async run(): Promise<void> {
    await LeafHandInteractor.get("right").trigger(interactable("CounterTarget"))
    await sleep(100)
    const timer = findObject("TimerRoot")
    const position = timer.getTransform().getWorldPosition()
    check(controller().isTimerRunning && timer.enabled, "counter pinch drops a running timer")
    const hit = controller().lastTimerHitPosition
    check(position.sub(hit.add(new vec3(0, 25, 0))).length < 0.1, "timer ring is 25 cm above the interaction hit")
    check(timer.getParent() !== findObject("Camera Object"), "timer is world-locked, not camera-parented")
    const potTarget = interactable("PotTarget")
    await LeafHandInteractor.get("right").trigger(potTarget)
    await sleep(100)
    const potHit = potTarget.getTransform().getWorldPosition()
    check(controller().isTimerRunning, "pinching the pot starts a timer")
    check(findObject("TimerRingBlue").enabled, "pot pinch shows the countdown ring")
    check(text("TimerText").startsWith("00:1"), "pot pinch shows the 15-second countdown")
    check(
      timer.getTransform().getWorldPosition().sub(potHit.add(new vec3(0, 25, 0))).length < 0.1,
      "pot timer appears 25 cm above the pot"
    )
    const before = timer.getTransform().getWorldPosition()
    findObject("Camera Object").getTransform().setWorldRotation(quat.fromEulerAngles(-0.4, -0.5, 0))
    await sleep(100)
    const after = timer.getTransform().getWorldPosition()
    check(before.sub(after).length < 0.01, "camera movement does not move the timer")
  }
}

