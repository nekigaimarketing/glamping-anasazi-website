export default {
  async fetch(request) {
    const url = new URL(request.url);
    const targetPath = url.pathname === '/' || url.pathname === '' ? '/guest' : url.pathname;
    const targetUrl = `https://glampinganasazi.com${targetPath}${url.search}`;
    return fetch(targetUrl, {
      method: request.method,
      headers: request.headers,
      redirect: 'follow'
    });
  }
};
