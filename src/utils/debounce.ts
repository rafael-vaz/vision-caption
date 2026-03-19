/* eslint-disable @typescript-eslint/no-explicit-any */
function debounce(callback: (...args: any) => void, delay: number) {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return (...args: any) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      callback(...args);
      timer = null;
    }, delay);
  };
}

export default debounce;
