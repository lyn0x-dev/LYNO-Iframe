export default {
  async fetch(request) {
    const url = new URL(request.url);
    url.protocol = "http:";
    url.hostname = "nl-ams01.altare.global";
    url.port = "25362";
    return fetch(new Request(url, request));
  }
};
