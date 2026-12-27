# طريقة تشغيل الموقع

## 1. إنشاء الـ Worker على Cloudflare

1. ادخل على [dash.cloudflare.com](https://dash.cloudflare.com/) وسجّل الدخول.
2. افتح **Workers & Pages**.
3. اضغط **Create** (إنشاء) واختار **Hello World**.
4. اكتب اسم الـ Worker واضغط **Deploy**.
5. اضغط **Edit code** (تعديل).
6. امسح الكود الموجود كله، وحط كود `worker.js` اللي في المستودع.
7. غيّر `hostname` و`port` لعنوان سيرفرك.
8. اضغط **Deploy**، وانسخ رابط الـ Worker.

```js
export default {
  async fetch(request) {
    const url = new URL(request.url);
    url.protocol = "http:";
    url.hostname = "SERVER_HOST"; // عنوان السيرفر
    url.port = "SERVER_PORT";     // البورت
    return fetch(new Request(url, request));
  }
};
```

## 2. عمل الدومين على DuckDNS

1. ادخل على [duckdns.org](https://www.duckdns.org/) وسجّل الدخول.
2. اكتب اسم الدومين واضغط **add domain**.
3. في خانة **current ip** حط `185.199.108.153` (ده IP بتاع GitHub Pages).
4. اضغط **update ip**.

## 3. إعداد مستودع GitHub

1. حط ملف `index.html` اللي في المستودع في مستودعك.
2. في `index.html` غيّر رابط الـ `iframe` لرابط الـ Worker:

```html
<iframe src="https://WORKER_NAME.ACCOUNT.workers.dev/"></iframe>
```

3. لو فيه سطر `og:url`، غيّره لدومين DuckDNS بتاعك.
4. من **Settings** ← **Pages** اختار **Deploy from a branch**، وبعدين الفرع `main` واضغط **Save**.
5. في **Custom domain** اكتب دومين DuckDNS (مثلًا `name.duckdns.org`) واضغط **Save**.
6. استنى الفحص يخلص، وفعّل **Enforce HTTPS**.

## 4. التجربة

افتح `https://name.duckdns.org`، والمفروض الموقع يظهر.

## ملاحظات

- الخطة المجانية في Cloudflare ليها حد 100 ألف طلب في اليوم.
- الاتصال بين Cloudflare والسيرفر HTTP (مش متشفر)، فخلي بالك من البيانات الحساسة.
