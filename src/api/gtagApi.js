export const dataLayer = {
  push: (payload) => {
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(payload);
    }
  },
};

export const getFbbCookie = (name="_fbp") => {
  const match = document.cookie.match(
    new RegExp("(^| )" + name + "=([^;]+)")
  );
  return match ? match[2] : null;
}

export const fetchBrowserIp = async () => {
  let ip = localStorage.getItem("browser_ip");
  if(!ip){
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    localStorage.setItem("browser_id", data.ip);
    return data.ip;
  }
  return ip;
}

export const getBrowserIp = () => {
  return localStorage.getItem("browser_id");
}
