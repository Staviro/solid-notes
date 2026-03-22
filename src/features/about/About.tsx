import { Footer, Header } from "../../components";

// You can create a layout feature in order to prevent adding header and footer on each and every feature
export const AboutFeature = () => {
  return (
    <>
      <Header />
      <div class="container p-default">
        <h1>About</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fuga facilis
          magni molestiae doloremque non aspernatur quas ipsa aliquam eius
          inventore!
        </p>

        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor nam
          voluptate, quibusdam quaerat porro ex officia impedit assumenda
          dolores, neque illo in cum eum culpa?
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel,
          voluptatibus.
        </p>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          Necessitatibus cumque itaque, at explicabo velit nihil iste odio
          officiis, nostrum, esse soluta libero tenetur deleniti et architecto!
          Dolorem, aperiam quia explicabo similique assumenda alias unde fugit
          ut optio asperiores, culpa labore.
        </p>
      </div>
      <Footer />
    </>
  );
};
