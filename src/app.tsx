import { Component } from "solid-js";
import { HashRouter, Route } from '@solidjs/router';
import { Home } from "./home";

export const App: Component = () => (
    <HashRouter root={Home}>
        
    </HashRouter>
)