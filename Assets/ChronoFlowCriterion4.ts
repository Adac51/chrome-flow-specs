import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {findObject, check, controller, text, interactable} from "./ChronoFlowLeafHelpers"
import {LeafHandInteractor} from "Leaf.lspkg/Interactors/interactor/LeafTwoHandInteractor"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"

@component
export class ChronoFlowCriterion4 extends Scenario {
  async run(): Promise<void> {
    const camera = findObject("Camera Object").getTransform()
    const originalPosition = camera.getWorldPosition()
    const originalRotation = camera.getWorldRotation()
    try {
      await LeafHandInteractor.get("right").trigger(interactable("PotTarget"))
      let waited = 0
      while (!controller().isTimerFinished && waited < 17000) {
        await sleep(50)
        waited += 50
      }
      check(controller().isTimerFinished, "15-second timer reaches zero")
      check(findObject("TimerRingRed").enabled, "finished pot timer pulses red")
      check(controller().chimeCount === 1, "gentle chime is triggered once")
      check(controller().isChimePlaying, "completion chime starts audible playback")

      const timerPosition = findObject("TimerRoot").getTransform().getWorldPosition()
      const direction = timerPosition.sub(originalPosition)
      const distance = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z)
      const pitch = Math.asin(direction.y / distance)
      const yaw = Math.atan2(-direction.x, -direction.z)

      camera.setWorldRotation(quat.fromEulerAngles(pitch, yaw + 0.65, 0))
      controller().refreshAlertVisibility()
      check(controller().isChevronVisible, "red direction chevron appears while pot is out of view")
      camera.setWorldRotation(quat.fromEulerAngles(pitch, yaw, 0))
      controller().refreshAlertVisibility()
      check(!controller().isChevronVisible, "chevron disappears when camera turns to the pot")
    } finally {
      camera.setWorldPosition(originalPosition)
      camera.setWorldRotation(originalRotation)
    }
  }
}

