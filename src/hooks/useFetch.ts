import { useEffect, useState } from "react";

interface IFetchOptions extends RequestInit {}
interface IArguments {
    url:string;
    options?: IFetchOptions;
}

interface IFetchReturn<T> {
    data: T | undefined;
    isLoading: boolean;
    error?: Error | unknown;
}

function useFetch<T>({url, options}: IArguments): IFetchReturn<T> {
    const [data, setData] = useState<T>();
    const [error, setError] = useState<Error | unknown>();
    const [isLoading, setIsLoading] = useState(false);

    async function fetchData() {
        try {
            setIsLoading(true);
            const value = await fetch(url, options);
            const toJson = await value.json();
            setData(toJson);
        } catch(err) {
            setError(err);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, [])
    return {
        data,
        error,
        isLoading
    }
}

export default useFetch;