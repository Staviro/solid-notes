import { Icons } from "../../assets/icons";
import { ToDoType, useToDoContext } from "../../context";
import "./todo-item.scss";

type ToDoItemType = ToDoType & { index: number };
export const ToDoItem = (props: ToDoItemType) => {
  const { removeItem } = useToDoContext();
  const formattedDate = Intl.DateTimeFormat("en-ZA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(props.reminderDate));

  return (
    <div class="todo-item">
      <div class="todo-item-header">
        <div>{props.title}</div>
        <div class="todo-item-icon">
          <img
            class="invert"
            src={Icons.delete}
            height={18}
            width={18}
            onClick={() => removeItem(props.index)}
            alt="More"
          />
        </div>
      </div>
      <div class="todo-item-desc">{props.description}</div>
      <div class="todo-item-date">{formattedDate}</div>
    </div>
  );
};
