export function callBackend(route: string, options = {}) {
    const config = useRuntimeConfig();

    return $fetch(route, {
        baseURL: config.public.apiBase,
        ...options,
    });
}

// makes calling the backend a function to ignore the headache of constantly configuring