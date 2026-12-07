import {Interactable} from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable"
import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"

@component
export class ChronoFlowController extends BaseScriptComponent {
  private content!: SceneObject
  private labelObject!: SceneObject
  private label!: Text3D
  private rulerMarksObject!: SceneObject
  private rulerMarks!: Text3D
  private stepButton!: Button
  private prepTarget!: Interactable
  private counterTarget!: Interactable
  private potTarget!: Interactable
  private timerTarget!: Interactable
  private timerRoot!: SceneObject
  private timerBlue!: SceneObject
  private timerRed!: SceneObject
  private timerText!: Text3D
  private chevron!: SceneObject
  private guides!: SceneObject
  private doneBadge!: SceneObject
  private cameraObject!: SceneObject
  private chime!: AudioComponent
  private redBaseScale!: vec3
  private stepIndex = 0
  private timerRunning = false
  private timerPaused = false
  private timerFinished = false
  private timerVisible = false
  private remaining = 15
  private deadline = 0
  private doneAt = 0
  private chimePlayCount = 0
  private lastTimerHit: vec3 = vec3.zero()

  onAwake(): void {
    this.createEvent("OnStartEvent").bind(() => this.initialize())
  }

  private findObject(name: string): SceneObject {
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
    throw new Error("Chrono-Flow could not find scene object: " + name)
  }

  private requireInteractable(name: string): Interactable {
    const component = this.findObject(name).getComponent(Interactable.getTypeName())
    if (!component) throw new Error("Chrono-Flow object has no SIK Interactable: " + name)
    return component
  }

  private requireText(name: string): Text3D {
    const component = this.findObject(name).getComponent("Text3D")
    if (!component) throw new Error("Chrono-Flow object has no Text3D: " + name)
    return component
  }

  private initialize(): void {
    this.content = this.findObject("ChronoFlowWorkspace")
    this.cameraObject = this.findObject("Camera Object")
    this.content.enabled = true
    this.positionWorkspaceForPreview()
    for (const name of ["CounterTop", "PrepGuides", "DoughRingVisual", "RulerBar", "RulerMarks", "StepLabelVisual", "BurnerPlate", "BurnerRim", "PotBody", "PotRim", "PotLid", "PotHandle"]) {
      this.findObject(name).enabled = true
    }
    this.labelObject = this.findObject("StepLabelVisual")
    this.label = this.requireText("StepLabelVisual")
    this.rulerMarksObject = this.findObject("RulerMarks")
    this.rulerMarks = this.requireText("RulerMarks")
    this.label.size = 120
    this.label.weight = 600
    this.rulerMarks.size = 42
    this.rulerMarks.weight = 600
    this.rulerMarksObject.getTransform().setLocalRotation(quat.fromEulerAngles(-Math.PI / 3, 0, 0))
    this.stepButton = this.labelObject.createComponent(Button.getTypeName()) as Button
    this.stepButton.size = new vec3(48, 7, 1)
    this.findObject("StepLabelTarget").enabled = false
    this.prepTarget = this.requireInteractable("PrepRingTarget")
    this.counterTarget = this.requireInteractable("CounterTarget")
    this.potTarget = this.requireInteractable("PotTarget")
    const potPosition = this.findObject("PotBody").getTransform().getLocalPosition()
    this.potTarget.getSceneObject().getTransform().setLocalPosition(
      new vec3(potPosition.x, potPosition.y + 6.5, potPosition.z)
    )
    this.timerTarget = this.requireInteractable("TimerTarget")
    this.timerRoot = this.findObject("TimerRoot")
    this.timerBlue = this.findObject("TimerRingBlue")
    this.timerRed = this.findObject("TimerRingRed")
    this.timerText = this.requireText("TimerText")
    this.timerText.size = 72
    for (const ring of [this.timerBlue, this.timerRed]) {
      ring.getTransform().setLocalScale(new vec3(10, 10, 10))
      ring.getTransform().setLocalRotation(quat.fromEulerAngles(Math.PI / 2, 0, 0))
    }
    this.chevron = this.findObject("OutOfViewChevron")
    this.guides = this.findObject("PrepGuides")
    this.doneBadge = this.findObject("DoneBadge")
    const chimeObject = this.findObject("AttentionChime")
    const chime = chimeObject.getComponent("AudioComponent")
    if (!chime) throw new Error("Chrono-Flow AttentionChime has no AudioComponent")
    if (!chime.audioTrack) throw new Error("Chrono-Flow AttentionChime has no AudioTrack assigned")
    this.chime = chime
    this.chime.volume = 1
    this.redBaseScale = this.timerRed.getTransform().getLocalScale()
    this.stepIndex = 0
    this.timerRunning = false
    this.timerPaused = false
    this.timerFinished = false
    this.timerVisible = false
    this.remaining = 15
    this.deadline = 0
    this.doneAt = 0
    this.chimePlayCount = 0
    this.lastTimerHit = vec3.zero()
    this.timerRoot.enabled = false
    this.timerTarget.getSceneObject().enabled = false
    this.timerRed.enabled = false
    this.chevron.enabled = false
    this.doneBadge.enabled = false
    this.stepButton.onTriggerUp.add(() => this.advanceStep())
    this.prepTarget.onTriggerEnd.add(() => this.advanceStep())
    this.counterTarget.onTriggerEnd.add((event) => this.dropFromEvent(event))
    this.potTarget.onTriggerEnd.add((event) => this.dropFromEvent(event))
    this.timerTarget.onTriggerEnd.add(() => this.toggleTimer())
    this.stepButton.onHoverEnter.add(() => this.setFocus(true))
    this.stepButton.onHoverExit.add(() => this.setFocus(false))
    this.prepTarget.onHoverEnter.add(() => this.setFocus(true))
    this.prepTarget.onHoverExit.add(() => this.setFocus(false))
    this.setStep(0)
    this.createEvent("UpdateEvent").bind(() => this.update())
  }

  private positionWorkspaceForPreview(): void {
    const cameraTransform = this.cameraObject.getTransform()
    const cameraPosition = cameraTransform.getWorldPosition()
    const viewDirection = cameraTransform.forward.uniformScale(-1)
    const horizontalLength = Math.sqrt(viewDirection.x * viewDirection.x + viewDirection.z * viewDirection.z)
    if (horizontalLength < 0.0001) throw new Error("Chrono-Flow camera must have a horizontal viewing direction")
    const horizontalForward = new vec3(viewDirection.x / horizontalLength, 0, viewDirection.z / horizontalLength)
    const yaw = Math.atan2(-horizontalForward.x, -horizontalForward.z)
    const counterPosition = this.findObject("CounterTop").getTransform().getLocalPosition()
    const cosine = Math.cos(yaw)
    const sine = Math.sin(yaw)
    const rotatedCounterPosition = new vec3(
      cosine * counterPosition.x + sine * counterPosition.z,
      counterPosition.y,
      -sine * counterPosition.x + cosine * counterPosition.z
    )
    const desiredCounterCenter = cameraPosition.add(horizontalForward.uniformScale(180)).add(new vec3(0, -65, 0))
    const workspaceTransform = this.content.getTransform()
    workspaceTransform.setWorldRotation(quat.fromEulerAngles(0, yaw, 0))
    workspaceTransform.setWorldPosition(desiredCounterCenter.sub(rotatedCounterPosition))
  }

  private setFocus(focused: boolean): void {
    const focus = this.findObject("StepFocusHighlight")
    focus.enabled = focused && this.stepIndex < 2
  }

  private setLabelPose(position: vec3): void {
    const rotation = quat.fromEulerAngles(-Math.PI / 3, 0, 0)
    this.labelObject.getTransform().setLocalPosition(position)
    this.labelObject.getTransform().setLocalRotation(rotation)
  }

  private setStep(index: number): void {
    this.stepIndex = index
    this.guides.enabled = index === 0
    this.prepTarget.getSceneObject().enabled = index === 0
    this.findObject("StepFocusHighlight").enabled = false
    if (index === 0) {
      this.label.text = "Step 2: Roll dough to 25 cm"
      this.setLabelPose(new vec3(-30, -73.8, -103))
      this.stepButton.inactive = false
    } else if (index === 1) {
      this.label.text = "Step 3: Spread sauce"
      this.setLabelPose(new vec3(30, -72.5, -103))
      this.stepButton.inactive = false
    } else {
      this.label.text = "Done — Enjoy!"
      this.stepButton.inactive = true
      this.doneBadge.enabled = true
      this.doneAt = getTime() + 2.5
    }
  }

  private advanceStep(): void {
    if (this.stepIndex < 2) this.setStep(this.stepIndex + 1)
  }

  private dropFromEvent(event: {interactor: {targetHitPosition: vec3 | null}; target: Interactable}): void {
    const hit = event.interactor.targetHitPosition ?? event.target.getTransform().getWorldPosition()
    if (this.stepIndex === 1 && event.target === this.potTarget) {
      const localPotPosition = this.potTarget.getSceneObject().getTransform().getLocalPosition()
      this.setLabelPose(localPotPosition.add(new vec3(0, 8, 0)))
    }
    this.dropTimerAt(hit)
  }

  public dropTimerAt(hit: vec3): void {
    this.lastTimerHit = hit
    const position = hit.add(new vec3(0, 25, 0))
    this.timerRoot.getTransform().setWorldPosition(position)
    this.timerTarget.getSceneObject().getTransform().setWorldPosition(position)
    this.timerRoot.enabled = true
    this.timerTarget.getSceneObject().enabled = true
    this.timerBlue.enabled = true
    this.timerRed.enabled = false
    this.chevron.enabled = false
    this.timerVisible = true
    this.timerRunning = true
    this.timerPaused = false
    this.timerFinished = false
    this.remaining = 15
    this.deadline = getTime() + 15
    this.timerText.text = "00:15"
  }

  private toggleTimer(): void {
    if (!this.timerVisible) return
    if (this.timerFinished) {
      this.timerVisible = false
      this.timerRoot.enabled = false
      this.timerTarget.getSceneObject().enabled = false
      this.chevron.enabled = false
      return
    }
    if (this.timerRunning) {
      this.remaining = Math.max(0, this.deadline - getTime())
      this.timerRunning = false
      this.timerPaused = true
      return
    }
    if (this.timerPaused) {
      this.timerRunning = true
      this.timerPaused = false
      this.deadline = getTime() + this.remaining
    }
  }

  private timerIsInView(): boolean {
    const cameraTransform = this.cameraObject.getTransform()
    const towardTimer = this.timerRoot.getTransform().getWorldPosition().sub(cameraTransform.getWorldPosition())
    if (towardTimer.length === 0) return true
    const cameraForward = cameraTransform.forward.uniformScale(-1)
    return cameraForward.dot(towardTimer) / towardTimer.length >= 0.94
  }

  private updateAlertVisibility(): void {
    if (this.timerFinished && this.timerVisible) this.chevron.enabled = !this.timerIsInView()
  }

  public refreshAlertVisibility(): void {
    this.updateAlertVisibility()
  }

  private update(): void {
    const now = getTime()
    if (this.timerRunning) {
      this.remaining = Math.max(0, this.deadline - now)
      this.timerText.text = "00:" + Math.ceil(this.remaining).toString().padStart(2, "0")
      if (this.remaining <= 0) {
        this.timerRunning = false
        this.timerFinished = true
        this.timerBlue.enabled = false
        this.timerRed.enabled = true
        this.chime.play(1)
        if (!this.chime.isPlaying()) throw new Error("Chrono-Flow completion chime did not start playing")
        this.chimePlayCount++
      }
    }
    if (this.timerFinished && this.timerVisible) {
      const factor = 1 + Math.sin(now * 5) * 0.08
      this.timerRed.getTransform().setLocalScale(new vec3(this.redBaseScale.x * factor, this.redBaseScale.y * factor, this.redBaseScale.z))
      this.updateAlertVisibility()
    }
    if (this.doneAt > 0 && now >= this.doneAt) {
      this.content.enabled = false
      this.doneBadge.enabled = false
      this.doneAt = 0
    }
  }

  public get currentStep(): number { return this.stepIndex }
  public get isTimerRunning(): boolean { return this.timerRunning }
  public get isTimerPaused(): boolean { return this.timerPaused }
  public get isTimerFinished(): boolean { return this.timerFinished }
  public get isTimerVisible(): boolean { return this.timerVisible }
  public get isChimePlaying(): boolean { return this.chime.isPlaying() }
  public get isChevronVisible(): boolean { return this.chevron.enabled }
  public get isWorkspaceCleared(): boolean { return !this.content.enabled }
  public get chimeCount(): number { return this.chimePlayCount }
  public get lastTimerHitPosition(): vec3 { return this.lastTimerHit }
}
