/**
 * Declares the global route function injected by Ziggy in the Inertia setup.
 * This resolves the "Cannot find name 'route'." TypeScript error.
 */
declare function route(name: string, params?: any): string;


// Declares the global properties that Ziggy adds to the window object.
// You might need this if you rely on the global object for types.
interface Window {
    route: typeof route;
}