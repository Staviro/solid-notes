import { Component } from "solid-js";
import "./header.scss";
import { A } from "@solidjs/router";

export const Header: Component = () => {
  return (
    <header>
      <nav>
        <div class="container px-default">
          <div class="nav-content">
            <div class="nav-content-start">
              <div class="nav-brand">
                <b>SOLID</b>
                NOTES
              </div>
            </div>
            <div class="nav-content-end">
              <div class="nav-links">
                <A class="nav-link" href="/" title="Home">
                  Home
                </A>
                <A class="nav-link" href="/about" title="About">
                  About
                </A>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
