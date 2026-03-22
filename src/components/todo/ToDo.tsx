import { createSignal, Show, For, createEffect, Accessor } from "solid-js";
import { Icons } from "../../assets/icons";
import { AddToDo } from "../add-todo";
import { ToDoType, useToDoContext } from "../../context";
import { ToDoItem } from "../todo-item";
import "./todo.scss";
import { seedToDos } from "../../data/seed";

export const ToDo = () => {
  const [add, setAdd] = createSignal(false);
  const { data, addItem } = useToDoContext();

  const seedData = () => {
    seedToDos.forEach((item: ToDoType) => {
      addItem(item);
    });
  };

  return (
    <section class="section container px-default">
      <div class="section-header">Your Reminders ({data.length})</div>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore rem
        dolores nobis numquam fugiat, accusantium cupiditate ipsam repudiandae
        aperiam fugit minus sit laboriosam. Laborum dolore possimus laboriosam
        praesentium, vitae eos?
      </p>
      <div class="flex align-center g-default">
        <button class="btn btn-with-icon" onClick={() => setAdd(true)}>
          <img
            class="invert"
            src={Icons.add}
            alt="Add"
            height={12}
            width={12}
          />
          Add Reminder
        </button>

        <button class="btn btn-white" onClick={seedData}>
          Seed Data
        </button>
      </div>

      <Show when={add().toString() === "true"}>
        <AddToDo onClose={() => setAdd(false)} />
      </Show>
      <div class="todo-items">
        <For each={data}>
          {(item: ToDoType, index: Accessor<number>) => {
            return <ToDoItem {...item} index={index()}></ToDoItem>;
          }}
        </For>
      </div>
      <Show when={data.length === 0}>
        <div class="empty">
          <img
            src={Icons.databaseSearch}
            height={92}
            width={92}
            alt="Empty"
          ></img>
          <div>You do not have any reminders at the moment</div>
        </div>
      </Show>
    </section>
  );
};
