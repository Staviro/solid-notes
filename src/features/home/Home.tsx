import { Banner, Footer, Header, ToDo } from "../../components";
import { ToDoContextProvider } from "../../context";

// You can create a layout feature in order to prevent adding header and footer on each and every feature
export const HomeFeature = () => {
  return (
    <>
      <Header />
      <ToDoContextProvider>
        <Banner />
        <ToDo />
      </ToDoContextProvider>
      <Footer />
    </>
  );
};
