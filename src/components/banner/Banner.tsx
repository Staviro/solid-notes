import { Component } from "solid-js";
import "./banner.scss";

export const Banner: Component = () => {
  return (
    <div class="banner">
      <div class="container">
        <div class="banner-content">
          <div class="banner-title">
            <div class="color-primary">Plan Your Day</div>
            <div class="color-secondary">& Be Productive</div>
          </div>
          <div class="banner-desc">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident
            porro repellat beatae fugiat quo error?
          </div>
          <button class="btn mx-auto">Get Started</button>
        </div>
      </div>
    </div>
  );
};
