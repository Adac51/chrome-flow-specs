import {Interactable} from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable"
import {LeafHandInteractor} from "Leaf.lspkg/Interactors/interactor/LeafTwoHandInteractor"
import {ChronoFlowController} from "./ChronoFlowController"

export function findObject(name: string): SceneObject {
  const visit = (object: SceneObject): SceneObject | null => {
    if (object.name === name) return object
    for (let i = 0; i < object.getChildrenCount(); i++) {
      const found = visit(object.getChild(i))
      if (found) return found
    }
    return null
  }
  for (let i = 0; i < global.scene.getRootObjectsCount(); i++) {
    const found = visit(global.scene.getRootObject(i))
    if (found) return found
  }
  throw new Error("Test could not find scene object: " + name)
}
export function check(value: boolean, message: string): void {
  if (!value) throw new Error("Chrono-Flow acceptance failure: " + message)
}
export function interactable(name: string): Interactable {
  const value = findObject(name).getComponent(Interactable.getTypeName())
  if (!value) throw new Error("Missing SIK Interactable: " + name)
  return value
}
export function controller(): ChronoFlowController {
  const value = findObject("ChronoFlowRuntime").getComponent(ChronoFlowController.getTypeName())
  if (!value) throw new Error("Missing ChronoFlowController")
  return value
}
export function text(name: string): string {
  const value = findObject(name).getComponent("Text3D")
  if (!value) throw new Error("Missing Text3D: " + name)
  return value.text
}
