import { createContext, ParentProps, useContext } from "solid-js";
import { createStore, SetStoreFunction } from "solid-js/store";

export type ToDoType = {
  title: string;
  description: string;
  reminderDate: string;
};

interface ToDoContextInterface {
  data: ToDoType[];
  setData: SetStoreFunction<ToDoType[]>;
  addItem: (newItem: ToDoType) => void;
  removeItem: (index: number) => void;
}

export const ToDoContext = createContext<ToDoContextInterface>();

export const ToDoContextProvider = (props: ParentProps) => {
  const empty: ToDoType[] = [];
  const [data, setData] = createStore(empty);
  const addItem = (newItem: ToDoType) => {
    setData([...data, newItem]);
  };
  const removeItem = (index: number) => {
    const clone = [...data];
    clone.splice(index, 1);
    setData(clone);
  };
  const values = { data, setData, addItem, removeItem };
  return (
    <ToDoContext.Provider value={values}>{props.children}</ToDoContext.Provider>
  );
};

export const useToDoContext = () => {
  const context = useContext(ToDoContext);
  if (!context) {
    throw new Error("useToDoContext must be used within a ToDoContextProvider");
  }
  return context;
};
