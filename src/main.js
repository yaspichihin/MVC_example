import { TaskModel } from "./model/TaskModel.js";
import { TaskController } from "./controller/TaskController.js";
import { TaskView } from "./view/TaskView.js";
import { EventBroker } from "./events/EventBroker.js";

const eventBroker = new EventBroker();
const model = new TaskModel(eventBroker);
const controller = new TaskController(model);
const view = new TaskView(controller, eventBroker);

view.render(controller.getTasks());
