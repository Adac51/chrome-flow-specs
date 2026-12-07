import {scenariosIndex, ScenarioIndexEntry} from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {ChronoFlowCriterion1} from "./ChronoFlowCriterion1"
import {ChronoFlowCriterion2} from "./ChronoFlowCriterion2"
import {ChronoFlowCriterion3} from "./ChronoFlowCriterion3"
import {ChronoFlowCriterion4} from "./ChronoFlowCriterion4"
import {ChronoFlowCriterion5} from "./ChronoFlowCriterion5"

@component
export class ChronoFlowScenarioIndex extends BaseScriptComponent {
  @scenariosIndex
  static readonly entries: ScenarioIndexEntry[] = [
    {id: "chrono_flow_criterion_1_launch_layout", typename: ChronoFlowCriterion1.getTypeName() as TypeName<Scenario>},
    {id: "chrono_flow_criterion_2_advance_step", typename: ChronoFlowCriterion2.getTypeName() as TypeName<Scenario>},
    {id: "chrono_flow_criterion_3_drop_world_locked_timer", typename: ChronoFlowCriterion3.getTypeName() as TypeName<Scenario>},
    {id: "chrono_flow_criterion_4_out_of_view_alert", typename: ChronoFlowCriterion4.getTypeName() as TypeName<Scenario>},
    {id: "chrono_flow_criterion_5_pause_dismiss_done", typename: ChronoFlowCriterion5.getTypeName() as TypeName<Scenario>},
  ]
}
