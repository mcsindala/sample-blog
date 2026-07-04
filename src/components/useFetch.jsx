import React, { useState, useEffect } from 'react';

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);

  /*
  useEffect(() => {
  fetch('url')
  .then(res => { return res.json()})
  .then(data => {console.log(data)})
    }, [])
    */

  useEffect(() => {
    const abortController = new AbortController();

    /* 
    In case the user navigates to another page when data is still being fetched
    abort the fetch request using the AbortController
    */

    const timer = setTimeout(() => {
      /*Have control over your setTimeout function such as our case above
      the user unmounts or cancels the fetch request then the timer is cleared out as well */
      fetch(url, { signal: abortController.signal })
        .then((res) => {
          if (!res.ok) {
            throw Error('Could not fetch data from the resource');
          }
          return res.json();
        })
        .then((data) => {
          console.log(data);
          setData(data);
          setIsPending(false);
          setError(null);
        })
        .catch((err) => {
          if (err.name === 'AbortError') {
            console.log('Fetch Aborted');
            setIsPending(false);
            setError(err.message);
          }
        });

      return () => {
        abortController.abort();
        clearTimeout(timer);
      };
    }, 1000);
  }, [url]);

  return { data, setData, isPending, error };
};

export default useFetch;
