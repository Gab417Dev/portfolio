import { useEffect, useState } from "react";

const cache = new Map<string, Promise<unknown>>();

function loadJson(path: string): Promise<unknown> {
    let request = cache.get(path);

    if (!request) {
        request = fetch(`${import.meta.env.BASE_URL}${path}`)
            .then((res) => {
                if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
                return res.json();
            })
            .catch((err) => {
                cache.delete(path);
                throw err;
            });
        cache.set(path, request);
    }

    return request;
}

type State<T> = { path: string; data?: T; error?: Error };

export function useJson<T>(path: string) {
    const [state, setState] = useState<State<T>>({ path });

    useEffect(() => {
        let cancelled = false;

        loadJson(path).then(
            (data) => !cancelled && setState({ path, data: data as T }),
            (error: Error) => !cancelled && setState({ path, error }),
        );

        return () => {
            cancelled = true;
        };
    }, [path]);

    const current: State<T> = state.path === path ? state : { path };

    return {
        data: current.data,
        error: current.error,
        loading: !current.data && !current.error,
    };
}