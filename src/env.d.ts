declare module "*.vue" {
    import type { DefineComponent } from "vue";
    const component: DefineComponent<{}, {}, unknown>;
    export default component;
}

/// <reference types="astro/client" />

// Vue components expose their accepted attributes through $props.
declare namespace astroHTML.JSX {
    interface ElementAttributesProperty {
        $props: {};
    }
}
