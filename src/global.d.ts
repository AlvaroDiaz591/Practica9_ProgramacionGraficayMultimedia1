/// <reference types="react" />

declare module 'aframe';

declare namespace JSX {
    interface IntrinsicElements {
        'a-scene': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
        'a-entity': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
        'a-sky': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
        'a-text': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
        'a-plane': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
}

export {};
