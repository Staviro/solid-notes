import { ParentProps } from "solid-js";
import "./modal.scss";

type ModalProps = ParentProps & { id: string };

export const Modal = (props: ModalProps) => {
  return (
    <div class="modal" id={props.id}>
      <div class="modal-content">{props.children}</div>
    </div>
  );
};
