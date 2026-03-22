import { createSignal, Show } from "solid-js";
import { Icons } from "../../assets/icons";
import { Modal } from "../index";
import { ToDoType, useToDoContext } from "../../context";

export const AddToDo = (props: any) => {
  const formId = "form-add-todo";
  const [title, setTitle] = createSignal("");
  const [description, setDescription] = createSignal("");
  const [reminderDate, setReminderDate] = createSignal("");
  const [show, setShow] = createSignal(true);
  const { data, setData, addItem } = useToDoContext();

  const handleClose = () => {
    props?.onClose();
    setShow(false);
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    const newItem: ToDoType = {
      title: title(),
      description: description(),
      reminderDate: reminderDate(),
    };
    addItem(newItem);
    handleClose();
  };

  return (
    <Show when={show().toString() === "true"}>
      <Modal id="modal-add-todo">
        <div class="modal-header">
          <div>Add Reminder</div>
          <img
            src={Icons.close}
            height={16}
            width={16}
            alt="Close"
            onClick={handleClose}
          ></img>
        </div>
        <div class="modal-body">
          <form
            id="form-add-todo"
            onSubmit={(e) => {
              handleSubmit(e);
            }}
          >
            <div class="control-container">
              <label for="title">Title</label>
              <input
                type="text"
                id="title"
                name="title"
                class="form-input"
                value={title()}
                required={true}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div class="control-container">
              <label for="reminder-date">Date</label>
              <input
                type="date"
                id="reminder-date"
                name="reminderDate"
                class="form-input"
                value={reminderDate()}
                required={true}
                onChange={(e) => setReminderDate(e.target.value)}
              />
            </div>
            <div class="control-container">
              <label for="description">Description</label>
              <textarea
                id="description"
                name="description"
                class="form-input"
                rows={8}
                value={description()}
                required={true}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>
          </form>
        </div>
        <div class="modal-footer">
          <button
            class="btn btn-modal btn-white"
            type="button"
            onClick={handleClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            onClick={() =>
              (
                document.getElementById(formId) as HTMLFormElement
              )?.requestSubmit()
            }
            class="btn btn-modal"
          >
            Add
          </button>
        </div>
      </Modal>
    </Show>
  );
};
